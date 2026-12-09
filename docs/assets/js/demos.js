/* OteUI docs — live demos. 使用真实的 Ote* 组件与 dist/index.css 默认主题，
   不写任何覆盖样式；用户在项目里接入后看到的就是这个效果。 */
(function () {
    "use strict";

    if (!window.Vue || !window.OteUI) return;

    var UI = window.OteUI;

    function mount(name, options) {
        var nodes = document.querySelectorAll('[data-demo="' + name + '"]');
        Array.prototype.forEach.call(nodes, function (node) {
            var app = Vue.createApp(options);
            if (UI.default && UI.default.install) app.use(UI.default);
            app.mount(node);
        });
    }

    /* ---------------- Switch ---------------- */
    mount("switch", {
        data: function () {
            return { notify: true, digest: false, autoUpdate: true };
        },
        template:
            '<div class="ote-demo">' +
            '  <h3>通知与更新</h3>' +
            '  <p class="sub">OteSwitch · 默认主题，40 × 24 的蓝色轨道。</p>' +
            '  <div class="ote-row">' +
            '    <div><span class="label">推送通知</span><span class="hint">接收订单与系统消息</span></div>' +
            '    <ote-switch v-model="notify"></ote-switch>' +
            '  </div>' +
            '  <div class="ote-row">' +
            '    <div><span class="label">每日摘要</span><span class="hint">每天 09:00 发送一次</span></div>' +
            '    <ote-switch v-model="digest"></ote-switch>' +
            '  </div>' +
            '  <div class="ote-row">' +
            '    <div><span class="label">自动更新</span><span class="hint">仅 Wi-Fi 下下载安装包</span></div>' +
            '    <ote-switch v-model="autoUpdate"></ote-switch>' +
            '  </div>' +
            '  <div class="readout">notify = <code>{{ notify }}</code> · digest = <code>{{ digest }}</code></div>' +
            '</div>'
    });

    /* ---------------- Radio ---------------- */
    mount("radio", {
        data: function () {
            return { shipping: "standard" };
        },
        template:
            '<div class="ote-demo">' +
            '  <h3>配送方式</h3>' +
            '  <p class="sub">OteRadioGroup 持有值，OteRadio 声明 value。</p>' +
            '  <ote-radio-group v-model="shipping">' +
            '    <span class="ote-option"><ote-radio value="standard">标准配送 · 3–5 天</ote-radio></span>' +
            '    <span class="ote-option"><ote-radio value="express">加急配送 · 明天送达</ote-radio></span>' +
            '    <span class="ote-option"><ote-radio value="pickup">到店自提 · 今天可取</ote-radio></span>' +
            '  </ote-radio-group>' +
            '  <div class="readout">shipping = <code>{{ shipping }}</code></div>' +
            '</div>'
    });

    /* ---------------- Check ---------------- */
    mount("check", {
        data: function () {
            return { interests: ["tech", "design"] };
        },
        template:
            '<div class="ote-demo">' +
            '  <h3>内容偏好</h3>' +
            '  <p class="sub">OteCheckGroup 绑定数组，选中项写回 v-model。</p>' +
            '  <ote-check-group v-model="interests">' +
            '    <span class="ote-option"><ote-check value="tech">科技</ote-check></span>' +
            '    <span class="ote-option"><ote-check value="design">设计</ote-check></span>' +
            '    <span class="ote-option"><ote-check value="reading">阅读</ote-check></span>' +
            '    <span class="ote-option"><ote-check value="travel">旅行</ote-check></span>' +
            '  </ote-check-group>' +
            '  <div class="readout">interests = <code>{{ interests.join(" / ") }}</code></div>' +
            '</div>'
    });
})();
