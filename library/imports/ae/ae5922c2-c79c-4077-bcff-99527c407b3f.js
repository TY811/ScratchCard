"use strict";
cc._RF.push(module, 'ae592LCx5xAd7z/mVJ8QHs/', 'Main');
// scripts/Main.ts

"use strict";
// 更多精彩游戏，敬请客观选择
// https://store.cocos.com/app/search?name=yanyidaka
// https://store.cocos.com/app/search?name=superawen
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var RECT_SIZE = 40;
var CLEAR_SIZE = 40;
var NewClass = /** @class */ (function (_super) {
    __extends(NewClass, _super);
    function NewClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.NodeMask = null;
        _this.NodeTicket = null;
        _this.tempDrawPoints = [];
        _this.polygonPointsList = [];
        return _this;
    }
    NewClass.prototype.onLoad = function () {
        cc.debug.setDisplayStats(false);
        this.onReset();
        this.NodeTicket.on(cc.Node.EventType.TOUCH_START, this.touchStartEvent, this);
        this.NodeTicket.on(cc.Node.EventType.TOUCH_MOVE, this.touchMoveEvent, this);
        this.NodeTicket.on(cc.Node.EventType.TOUCH_END, this.touchEndEvent, this);
        this.NodeTicket.on(cc.Node.EventType.TOUCH_CANCEL, this.touchEndEvent, this);
    };
    NewClass.prototype.touchStartEvent = function (event) {
        var point = this.NodeTicket.convertToNodeSpaceAR(event.getLocation());
        this.clearMask(point);
    };
    NewClass.prototype.touchMoveEvent = function (event) {
        var point = this.NodeTicket.convertToNodeSpaceAR(event.getLocation());
        this.clearMask(point);
    };
    NewClass.prototype.touchEndEvent = function () {
        this.tempDrawPoints = [];
    };
    NewClass.prototype.clearMask = function (pos) {
        var mask = this.NodeMask;
        var stencil = mask._graphics;
        var len = this.tempDrawPoints.length;
        this.tempDrawPoints.push(pos);
        if (len <= 1) {
            stencil.circle(pos.x, pos.y, CLEAR_SIZE / 2);
            stencil.fill();
            this.polygonPointsList.forEach(function (item) {
                if (item.isHit) {
                    return;
                }
                var xFlag = pos.x > item.rect.x && pos.x < item.rect.x + item.rect.width;
                var yFlag = pos.y > item.rect.y && pos.y < item.rect.y + item.rect.height;
                if (xFlag && yFlag) {
                    item.isHit = true;
                }
            });
        }
        else {
            var prevPos_1 = this.tempDrawPoints[len - 2];
            var curPos_1 = this.tempDrawPoints[len - 1];
            stencil.moveTo(prevPos_1.x, prevPos_1.y);
            stencil.lineTo(curPos_1.x, curPos_1.y);
            stencil.lineWidth = CLEAR_SIZE;
            stencil.lineCap = cc.Graphics.LineCap.ROUND;
            stencil.lineJoin = cc.Graphics.LineJoin.ROUND;
            stencil.strokeColor = cc.color(255, 255, 255, 255);
            stencil.stroke();
            this.polygonPointsList.forEach(function (item) {
                item.isHit = item.isHit || cc.Intersection.lineRect(prevPos_1, curPos_1, item.rect);
            });
        }
    };
    NewClass.prototype.onReset = function () {
        var mask = this.NodeMask;
        mask._graphics.clear();
        this.tempDrawPoints = [];
        this.polygonPointsList = [];
        this.NodeTicket.getComponent(cc.Graphics).clear();
        for (var x = 0; x < this.NodeTicket.width; x += RECT_SIZE) {
            for (var y = 0; y < this.NodeTicket.height; y += RECT_SIZE) {
                this.polygonPointsList.push({
                    rect: cc.rect(x - this.NodeTicket.width / 2, y - this.NodeTicket.height / 2, RECT_SIZE, RECT_SIZE),
                    isHit: false
                });
            }
        }
    };
    __decorate([
        property(cc.Mask)
    ], NewClass.prototype, "NodeMask", void 0);
    __decorate([
        property(cc.Node)
    ], NewClass.prototype, "NodeTicket", void 0);
    NewClass = __decorate([
        ccclass
    ], NewClass);
    return NewClass;
}(cc.Component));
exports.default = NewClass;

cc._RF.pop();