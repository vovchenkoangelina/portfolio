export function initDemonstrationMenu() {
    const menuItems = document.querySelectorAll('.demonstration__menu-item');
    const rooms = document.querySelectorAll('.demonstration__room');

    if (rooms.length > 0) {
        rooms.forEach(room => room.style.display = 'none');
        rooms[0].style.display = 'block';
        menuItems[0].classList.add('active');
    }

    menuItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            rooms.forEach(room => room.style.display = 'none');
            rooms[index].style.display = 'block';
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
}