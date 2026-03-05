const menu = [
    {  
        id: 'admiral',
        image: 'img/png/proj1.png',
        city: 'Rostov-on-Don<br>LCD admiral',
        area: '81 m2',
        'repair-time': '3.5 months',
        'repair-cost': 'Upon request',
        isActive: true,
    },
    {
        id: 'sochi',
        image: 'img/png/proj2.png',
        city: 'Sochi<br>thieves',
        area: '105 m2',
        'repair-time': '4 months',
        'repair-cost': 'Upon request',
        isActive: false,
    },
    {  
        id: 'patriotic',
        image: 'img/png/proj3.png',
        city: 'Rostov-on-Don<br>LCD Patriotic',
        area: '93 m2',
        'repair-time': '3 months',
        'repair-cost': 'Upon request',
        isActive: false,
    },
];

let selectedId = 
menu.find(item => item.isActive)?.id || menu[0].id;
const integrateData = sliderData => {
    const imageWindow = document.querySelector('.project-images');
    if (imageWindow) {
        imageWindow.style.backgroundImage = `url("${sliderData.image}")`;
        imageWindow.style.backgroundSize = 'cover';
        imageWindow.style.backgroundPosition = 'center';
    }



    document.querySelectorAll('.info').forEach(block => {
        const field = block.dataset.field;
        const valueE1 = block.querySelector('.info__text');
        if(valueE1) {
            if (field === 'city') {
                valueE1.innerHTML = sliderData.city;
            } else if (field === 'area') {
                valueE1.innerHTML = sliderData.area;
            } else if (field === 'time') {
                valueE1.innerHTML = sliderData['repair-time'];
            } else if (field === 'cost') {
                valueE1.innerHTML = sliderData['repair-cost'];
            } else {
                valueE1.innerHTML = sliderData[field] || '-';
            }

        }
    });



    document.querySelectorAll('.project-nav__item').forEach(btn => {
        if (btn.dataset.city === sliderData.id) {
            btn.style.color = '#E3B873';
            btn.classList.add('active');
            btn.style.borderBottom = '2px solid E3B873';
            btn.style.paddingBottom = '5px';
        } else {
            btn.style.color = 'rgba(255, 255, 255, 0.3)'
            btn.classList.remove('active');
            btn.style.borderBottom = 'none'
        }
    });



    const dots = document.querySelectorAll('.dot');
    const currentIndex = menu.findIndex(item => 
        item.id === sliderData.id);
        dots.forEach((dot, index) => {
            dot.innerHTML = '';
            if (index === currentIndex) {
                dot.innerHTML = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="9.56667" height="9.56667" rx="4.78333" fill="white"/></svg>`;
            } else {
                dot.innerHTML = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="9.56667" height="9.56667" rx="4.78333" fill="white" fill-opacity="0.3"/></svg>`;
            }
        });
        selectedId = sliderData.id;
    };
        
    

        const onSelectSlider = sliderData => {
            if(!sliderData || !sliderData.id) {
                console.error('Invalid slider data passed to onSelectSlider');
                return;
            }
            integrateData(sliderData);
        };



        

        document.querySelectorAll('.project-nav__item').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.city;
                const sliderData = menu.find(item => item.id === id);
                if(sliderData) onSelectSlider(sliderData);
        });
    });




    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const sliderData = menu[index];
            if(sliderData) onSelectSlider (sliderData);
        });
    });



    const leftArrow = document.querySelector('.project-vector__left');
    const rightArrow = document.querySelector('.project-vector__right');
    

    if (leftArrow) {
        leftArrow.addEventListener('click', () => {
        const currentIndex = menu.findIndex(item => item.id === selectedId);
        const prevIndex = (currentIndex - 1 + menu.length) % menu.lenght;
        onSelectSlider(menu[prevIndex]);
    }); 
};



        if (rightArrow) {
        rightArrow.addEventListener('click', () => {
        const currentIndex = menu.findIndex(item => item.id === selectedId);
        const nextIndex = (currentIndex + 1) % menu.length;
        onSelectSlider(menu[nextIndex]);
    });
}



    const initialSlider = menu.find(item => item.id === selectedId);
    if(initialSlider) {
        integrateData (initialSlider);
    };






