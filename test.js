(function() {
    'use strict';

    // Вимикаємо pointer events коли натиснута стрілка
    document.addEventListener('keydown', function(e) {
        var arrows = [37, 38, 39, 40]; // ліво, вгору, право, вниз
        if (arrows.indexOf(e.keyCode) !== -1) {
            document.body.style.pointerEvents = 'none';
        }
    });

    // Вмикаємо назад тільки якщо реально рухається миша
    document.addEventListener('pointermove', function() {
        document.body.style.pointerEvents = '';
    });

})();
