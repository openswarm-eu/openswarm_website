var lastScrollTop = 0; // if you want to know if scroll is up or down
const header = document.getElementById('masthead');
document.addEventListener('scroll', (event) => {
	if (window.scrollY>90) {
		header.classList.add("scrolled");
	}
		else {
			header.classList.remove("scrolled");
		}
		// Scroll up or down 
	let st = window.scrollY;
	if (st > lastScrollTop ){
		header.classList.add('down');
	} else {
		header.classList.remove('down');
	}
	lastScrollTop = st;
});

// toggle menu mobile 
const menu =  document.getElementById('site-navigation');
const toggle =  menu.getElementsByClassName('menu-toggle')[0];
toggle.addEventListener('click', (e) => {
	menu.classList.toggle('toggled');
})

// submenu for mobile
const links = menu.getElementsByClassName('menu-item-has-children');
for (i = 0; i < links.length; i++) {
	links[i].addEventListener('click', toggleSubMenu );
}

function toggleSubMenu(e) {
	// console.log('toto');
	if( menu.classList.contains('toggled') ) {
		if(e.target.parentNode.querySelector('.sub-menu').classList.contains('open')) {
			e.target.parentNode.querySelector('.sub-menu').classList.remove('open');				
		}
		else {
			for (i = 0; i < links.length; i++) {
				if(links[i] != e.target) {
					links[i].querySelector('.sub-menu').classList.remove('open');
				}
			}
			e.target.parentNode.querySelector('.sub-menu').classList.add('open');
		}
	}
}