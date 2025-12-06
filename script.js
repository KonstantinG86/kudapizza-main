// выводит окошко на экран
// alert('222');

// Только раскрытие текста
// document.querySelector('.info__link').addEventListener('click', function () {
//     this.remove()
//     document.querySelector('.info__text').classList.add('info__text--active');
// })

let buttonText;
// let buttonText2 = "Скрыть текст";

// Раскрытие-сворачивание
// document.querySelector('.info__link').addEventListener('click', function () {
//     document.querySelector('.info__text').classList.toggle('info__text--active');
//     if (this.textContent == 'Показать полностью') {
//         this.textContent = "Скрыть текст";
//     } else {
//         this.textContent = "Показать полностью";
//     }
// })

// без дата сет
// document.querySelector('.info__link').addEventListener('click', function () {
//     document.querySelector('.info__text').classList.toggle('info__text--active');
//     buttonText = this.textContent;
//     this.textContent = buttonText2;
//     buttonText2 =  buttonText;
// })

// более правильный вариант, так как текст весь должен храниться в HTML
document.querySelector('.info__link').addEventListener('click', function () {
    document.querySelector('.info__text').classList.toggle('info__text--active');
    buttonText = this.textContent;
    this.textContent = this.dataset.text;
    this.dataset.text =  buttonText;
})

// Для ожидания полной загрузки страницы
document.addEventListener('DOMContentLoaded', function () {
    // объявление константы кнопки и проверка ее существования
    const buttonPopup = document.querySelector('.catalog__filter');
    if (buttonPopup) {
        buttonPopup.addEventListener('click', function () {
            // объявление константы popup и проверка его существования
            const popupFilter = document.querySelector('.popup-filter');
            if (popupFilter) {
                // отключаем скролл body
                document.body.classList.add('no-scroll');
                // Если он есть добавить к нему нужные классы
                popupFilter.classList.add('popup-filter--show');
                // Задержка для плавного появления в мс.
                setTimeout(function () {
                    popupFilter.classList.add('popup-filter--active');
                }, 10);
            }
        })

        // закрытие popup
        const buttonPopupClose = document.querySelector('.popup-filter__button-close');
        if (buttonPopupClose) {
            buttonPopupClose.addEventListener('click', function () {
                // объявление константы popup и проверка его существования
                const popupFilter = document.querySelector('.popup-filter');
                if (popupFilter) {
                    // удаляем классы
                    popupFilter.classList.remove('popup-filter--active');
                    // Задержка для плавного появления в мс.
                    setTimeout(function () {
                        popupFilter.classList.remove('popup-filter--show');
                    }, 300);
                    // включаем скролл body
                    document.body.classList.remove('no-scroll');
                }
            })
        }
    }

    // закрытие popup по клику вне его
    const popupFilter = document.querySelector('.popup-filter');
    if (popupFilter) {
        popupFilter.addEventListener('click', function (event) {
            if (event.target === popupFilter) {
                // удаляем классы
                popupFilter.classList.remove('popup-filter--active');
                // Задержка для плавного появления в мс.
                setTimeout(function () {
                    popupFilter.classList.remove('popup-filter--show');
                }, 300);
                // включаем скролл body
                document.body.classList.remove('no-scroll');
            }
        })
    }

    let titles = [
        'Общее',
        'Сыр',
        'Мясо',
        'Компонент'
    ];

    let buttons = [
        [
        'Суппр хит', 
        'новинка', 
        'С мясом', 
        'Вегитрианская', 
        'С курицей',
        'Без лука', 
        'С грибами', 
        'С морепродуктами', 
        'Барбекю'
        ],
        [
        'Реджанито',
        'Моцарелла',
        'Чеддер',
        'С голубой плесенью',
        'Смесь итальянских сыров',
        'Мягкий молодой сыр'
        ],
        [
        'Пепперони',
        'Свинина',
        'Ветчина',
        'Бекон',
        'Говядина',
        'Чоризо',
        'Колбаски',
        'Куриная грудка'
        ],
        [
        'Креветка',
        'Ананасы',
        'Шампиньоны',
        'Лук',
        'Перец халапеньо',
        'Орегано',
        'Зеленый перец',
        'Томаты',
        'Чеснок',
        'Красный перец',
        'Оливки',
        'Маслины',
        'Клубника',
        'Смесь итальянских трав'
        ]
    ];
    
    const groups  = document.querySelector('.popup-filter__groups');
    if (groups) {
        let groupHtml = '';
        for (let i = 0; i < titles.length; i++) {
            let buttonsHtml = '';
            for (let j = 0; j < buttons[i].length; j++) {
                buttonsHtml += `<button>${buttons[i][j]}</button>`
            }
            groupHtml += `<div class="popup-filter__item">
                <h3>${titles[i]}</h3>
                <div class="popup-filter__all">
                    ${buttonsHtml}
                </div>
            </div>`
            }
            groups.innerHTML = groupHtml;
            console.log(groupHtml)
        }
    // const list = document.querySelector('.filter-common');
    // if (list) {      
    //     for (let i = 0; i < titles.length; i++) {

    //         for (let j = 0; j < buttons.length; j++) {
    //             let newElement = document.createElement('button');
    //             newElement.textContent = buttons[j];
    //             list.append(newElement);
    //     }
    //     }
    // }
});