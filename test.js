(function() {
    'use strict';

    function init() {
        document.addEventListener('keydown', function(e) {
            var arrows = [37, 38, 39, 40];
            if (arrows.indexOf(e.keyCode) !== -1) {
                document.body.style.pointerEvents = 'none';
            }
        });

        document.addEventListener('pointermove', function() {
            document.body.style.pointerEvents = '';
        });
    }

    if (window.appready) {
        init();
    } else {
        Lampa.Listener.follow('app', function(e) {
            if (e.type == 'ready') init();
        });
    }

})();
