document.addEventListener('DOMContentLoaded', function() {

    // nav-menu-toggle

    const menuToggleBtn = document.querySelector('.nav-menu-toggle');
    const menuLinks = document.querySelectorAll('.nav-menu a');
    const menu = document.querySelector('.nav-menu');

    menuToggleBtn.addEventListener('click', toggleMenu);

    menuLinks.forEach(link => link.addEventListener('click', closeMenu));

    function toggleMenu() {

        if (menu.classList.contains('open')) {

            menu.classList.remove('open');

        } else {

            menu.classList.add('open');

        }

    }

    function closeMenu() {

        menu.classList.remove('open');

    }

});