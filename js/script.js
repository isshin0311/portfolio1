const loadingAreaGrey =document.querySelector('#loading');
const loadingAreaGreen = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');
window.addEventListener('load',() =>{
    loadingAreaGrey.animate(
        {
            opacity:[1, 0],
            visibility:'forwards',
        },
        {
            duration: 2000,
            delay:1200,
            easing:'ease',
            fill:'forwards',
        }
    );

    loadingAreaGreen.animate(
        {
            translate: ['0 100vh', '0 0', '0 -100vh']
        },
        {
            duration: 2000,
            delay:800,
            easing: 'ease',
            fill:'forwards',
        }
    );

    loadingText.animate(
        [
            {
                opacity: 1,
                offset: .8 //80%
            },
            {
                opacity:0,
                offset: 1 //100%
            },
        ],
        {
            duration: 1200,
            easing: 'ease',
            fill: 'forwards',
        }
    );
});
const Top = document.querySelector(".material-icons-outlined")

Top.addEventListener("click", () => {
    window.scrollTo({top: 0,behavior: "smooth"});
});