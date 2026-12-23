// Apply the saved theme before the page paints, so there is no flash.
(function () {
    try {
        var saved = localStorage.getItem('theme');
        var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (dark) {
            document.documentElement.classList.add('dark');
        }
    } catch (e) {
        // localStorage may be blocked; keep the default light theme.
    }
})();
