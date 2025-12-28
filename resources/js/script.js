// animated on scroll

AOS.init({
    easing: 'ease-in-out-sine'
});

// pre loader

var cSpeed = 0;
var cWidth = 150;
var cHeight = 150;
var cTotalFrames = 12;
var cFrameWidth = 100;
var cImageSrc = 'resources/images/loader.gif';
var cImageTimeout = false;
var cIndex = 0;
var cXpos = 0;
var cPreloaderTimeout = false;
var SECONDS_BETWEEN_FRAMES = 0;
function startAnimation() {
	document.getElementById('loaderImage').style.backgroundImage = 'url(' + cImageSrc + ')';
	document.getElementById('loaderImage').style.width = cWidth + 'px';
	document.getElementById('loaderImage').style.height = cHeight + 'px';
}
function continueAnimation() {
	cXpos += cFrameWidth;
	cIndex += 1;
	if (cIndex >= cTotalFrames) {
		cXpos = 0;
		cIndex = 0;
	}
	if (document.getElementById('loaderImage'))
		document.getElementById('loaderImage');

	cPreloaderTimeout = setTimeout('continueAnimation()');
}
function stopAnimation() {
	clearTimeout(cPreloaderTimeout);
	cPreloaderTimeout = false;
}
function imageLoader(s, fun)
{
	clearTimeout(cImageTimeout);
	cImageTimeout = 0;
	genImage = new Image();
	genImage.onload = function () { cImageTimeout = setTimeout(fun, 0) };
	genImage.onerror = new Function('alert(\'Could not load the image\')');
	genImage.src = s;
}
new imageLoader(cImageSrc, 'startAnimation()');
setTimeout(function () {
	$(".loader").fadeOut("slow");
}, 1500);

//back to top

if ($('#back-to-top').length) {
    var scrollTrigger = 100,
        backToTop = function () {
            var scrollTop = $(window).scrollTop();
            if (scrollTop > scrollTrigger) {
                $('#back-to-top').addClass('show');
            } else {
                $('#back-to-top').removeClass('show');
            }
        };
    backToTop();
    $(window).on("scroll", function () {
        backToTop();
    });
    $('#back-to-top').on("click", function (e) {
        e.preventDefault();
        $('html,body').animate({
            scrollTop: 0
        }, 700);
    });
}

// slider

$('#slider').owlCarousel({
    loop: true,
    dots: false,
    nav: false,
    autoplay: true,
    smartSpeed: 500,
    autoplayTimeout: 2000,
    responsive: {
        0: {
            items: 2
        },
        600: {
            items: 4
        },
        1000: {
            items: 6
        }
    }
});

