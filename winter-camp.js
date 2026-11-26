/* Winter Camp Landing Page for ChabadOne - v1.0.0
   Effects only. If this file is blocked, the page still shows everything:
   - counts the badge number up (e.g. 0 -> 7)
   - fades sections in as you scroll
   - builds the WhatsApp share link and the flyer download link from the page itself */
(function () {
    function run() {
        var root = document.documentElement;
        if (root.className.indexOf("wc-js") < 0) { root.className += " wc-js"; }

        /* 1. Badge count-up */
        /* The editable number is never rewritten: a temporary counter is laid over it,
           then removed, so the editor always keeps the real value. */
        var num = document.querySelector(".wc-badge-num");
        if (num) {
            var target = parseInt((num.textContent || "").replace(/[^0-9]/g, ""), 10);
            if (target > 1 && target < 100) {
                var n = 0;
                var ctr = document.createElement("span");
                ctr.className = "wc-counter";
                ctr.textContent = "0";
                num.className += " wc-counting";
                num.appendChild(ctr);
                var step = Math.max(60, Math.round(900 / target));
                var t = setInterval(function () {
                    n += 1;
                    ctr.textContent = String(n);
                    if (n >= target) {
                        clearInterval(t);
                        if (ctr.parentNode) { ctr.parentNode.removeChild(ctr); }
                        num.className = num.className.replace(" wc-counting", "") + " wc-pop";
                    }
                }, step);
            }
        }

        /* 2. Reveal on scroll */
        var secs = document.querySelectorAll(".wc-reveal");
        if ("IntersectionObserver" in window) {
            var io = new IntersectionObserver(function (entries) {
                for (var i = 0; i < entries.length; i++) {
                    if (entries[i].isIntersecting) {
                        entries[i].target.className += " wc-in";
                        io.unobserve(entries[i].target);
                    }
                }
            }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
            for (var i = 0; i < secs.length; i++) { io.observe(secs[i]); }
        } else {
            for (var j = 0; j < secs.length; j++) { secs[j].className += " wc-in"; }
        }

        /* 3. WhatsApp share: message from the hidden "WhatsApp message" field + this page's link */
        var msgBox = document.querySelector(".wc-share-msg");
        var msg = msgBox ? (msgBox.textContent || "").replace(/^\s+|\s+$/g, "") : "";
        var wa = document.querySelectorAll(".wc-share-wa a");
        for (var k = 0; k < wa.length; k++) {
            var href = wa[k].getAttribute("href") || "";
            if (href === "" || href === "#" || href.indexOf("whatsapp") > -1 || href.indexOf("wa.me") > -1) {
                wa[k].setAttribute("href", "https://wa.me/?text=" + encodeURIComponent((msg ? msg + " " : "") + window.location.href.split("#")[0]));
                wa[k].setAttribute("target", "_blank");
                wa[k].setAttribute("rel", "noopener");
            }
        }

        /* 4. Download flyer: points to whatever flyer image was uploaded */
        var flyer = document.querySelector(".wc-flyer-frame img");
        var dl = document.querySelectorAll(".wc-share-dl a");
        if (flyer && flyer.src && flyer.src.indexOf("spacer.gif") < 0) {
            for (var d = 0; d < dl.length; d++) {
                var h = dl[d].getAttribute("href") || "";
                if (h === "" || h === "#") {
                    dl[d].setAttribute("href", flyer.src);
                    dl[d].setAttribute("download", "");
                    dl[d].setAttribute("target", "_blank");
                }
            }
        }
    }
    if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", run); } else { run(); }
})();
