// 更多精彩游戏，敬请客观选择
// https://store.cocos.com/app/search?name=yanyidaka
// https://store.cocos.com/app/search?name=superawen

const {ccclass, property} = cc._decorator;
const RECT_SIZE = 40;
const CLEAR_SIZE = 40;

@ccclass
export default class NewClass extends cc.Component {
    @property(cc.Mask)
    NodeMask: cc.Mask = null;

    @property(cc.Node)
    NodeTicket: cc.Node = null;

    private tempDrawPoints: cc.Vec2[] = [];
    private polygonPointsList: { rect: cc.Rect; isHit: boolean }[] = [];
    
    onLoad () {
        cc.debug.setDisplayStats(false)
        this.onReset();
        this.NodeTicket.on(cc.Node.EventType.TOUCH_START, this.touchStartEvent, this);
        this.NodeTicket.on(cc.Node.EventType.TOUCH_MOVE, this.touchMoveEvent, this);
        this.NodeTicket.on(cc.Node.EventType.TOUCH_END, this.touchEndEvent, this);
        this.NodeTicket.on(cc.Node.EventType.TOUCH_CANCEL, this.touchEndEvent, this);
    }

    touchStartEvent(event) {
        let point = this.NodeTicket.convertToNodeSpaceAR(event.getLocation());
        this.clearMask(point);
    }

    touchMoveEvent(event) {
        let point = this.NodeTicket.convertToNodeSpaceAR(event.getLocation());
        this.clearMask(point);
    }

    touchEndEvent() {
        this.tempDrawPoints = [];
    }

    clearMask(pos) {
        let mask: any = this.NodeMask;
        let stencil = mask._graphics;
        const len = this.tempDrawPoints.length;
        this.tempDrawPoints.push(pos);

        if (len <= 1) {
            stencil.circle(pos.x, pos.y, CLEAR_SIZE / 2);
            stencil.fill();

            this.polygonPointsList.forEach((item) => {
                if (item.isHit) {
                    return;
                }
                const xFlag = pos.x > item.rect.x && pos.x < item.rect.x + item.rect.width;
                const yFlag = pos.y > item.rect.y && pos.y < item.rect.y + item.rect.height;
                if (xFlag && yFlag) {
                    item.isHit = true;
                }
            });
        } else {
            let prevPos = this.tempDrawPoints[len - 2];
            let curPos = this.tempDrawPoints[len - 1];

            stencil.moveTo(prevPos.x, prevPos.y);
            stencil.lineTo(curPos.x, curPos.y);
            stencil.lineWidth = CLEAR_SIZE;
            stencil.lineCap = cc.Graphics.LineCap.ROUND;
            stencil.lineJoin = cc.Graphics.LineJoin.ROUND;
            stencil.strokeColor = cc.color(255, 255, 255, 255);
            stencil.stroke();

            this.polygonPointsList.forEach((item) => {
                item.isHit = item.isHit || cc.Intersection.lineRect(prevPos, curPos, item.rect);
            });
        }
    }

    onReset() {
        let mask: any = this.NodeMask;
        mask._graphics.clear();

        this.tempDrawPoints = [];
        this.polygonPointsList = [];
        this.NodeTicket.getComponent(cc.Graphics).clear();

        for (let x = 0; x < this.NodeTicket.width; x += RECT_SIZE) {
            for (let y = 0; y < this.NodeTicket.height; y += RECT_SIZE) {
                this.polygonPointsList.push({
                    rect: cc.rect(x - this.NodeTicket.width / 2, y - this.NodeTicket.height / 2, RECT_SIZE, RECT_SIZE),
                    isHit: false
                });
            }
        }
    }
}
