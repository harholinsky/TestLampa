(function() {
    'use strict';

    var manifest = {
        name: 'Fix Navigation',
        version: '1.0.0',
        description: 'Fix remote control navigation'
    };

    // Вимикаємо курсор при натисканні стрілок
    document.addEventListener('keydown', function(e) {
        var arrows = [37, 38, 39, 40];
        if (arrows.indexOf(e.keyCode) !== -1) {
            document.body.style.pointerEvents = 'none';
        }
    });

    document.addEventListener('pointermove', function() {
        document.body.style.pointerEvents = '';
    });

    window.plugin_manifest = manifest;
})();
