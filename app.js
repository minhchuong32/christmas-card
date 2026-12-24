var bbiTL = new TimelineMax(),
    // logo
    frame = document.getElementById("frame"),
    happy = document.getElementById("happy"),
    merry = document.getElementById("merry"),
    christmas = document.getElementById("christmas"),
    trees = document.getElementById("trees"),
    middle_tree = document.getElementById("middle_tree"),
    left_tree = document.getElementById("left_tree"),
    right_tree = document.getElementById("right_tree");

(function setupAudio() {
    var audio = document.getElementById("noelAudio");
    var musicToggle = document.getElementById("musicToggle");
    var musicIcon = musicToggle ? musicToggle.querySelector("i") : null;
    var userMuted = false;

    function updateMusicUI() {
        if (!musicToggle || !musicIcon || !audio) return;
        var playing = !audio.paused;
        musicToggle.classList.toggle("is-playing", playing);
        musicIcon.className = playing ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
    }

    function tryPlayAudio() {
        if (!audio || userMuted || !audio.paused) return;
        var playPromise = audio.play();
        if (playPromise && typeof playPromise.then === "function") {
            playPromise.then(updateMusicUI).catch(function () {
                updateMusicUI();
            });
        } else {
            updateMusicUI();
        }
    }

    document.addEventListener("DOMContentLoaded", tryPlayAudio);

    ["click", "touchstart", "keydown"].forEach(function (evt) {
        document.addEventListener(
            evt,
            function (e) {
                if (musicToggle && musicToggle.contains(e.target)) return;
                tryPlayAudio();
            },
            { passive: true }
        );
    });

    if (musicToggle && audio) {
        musicToggle.addEventListener("click", function (e) {
            e.stopPropagation();
            if (audio.paused) {
                userMuted = false;
                tryPlayAudio();
            } else {
                userMuted = true;
                audio.pause();
                updateMusicUI();
            }
        });
    }

    if (audio) {
        audio.addEventListener("play", updateMusicUI);
        audio.addEventListener("pause", updateMusicUI);
    }
})();

// animations

// item drop
var totalItems = 18;
for (var i = 1; i <= totalItems; ++i) {
    var lenght = Math.random() * (4.5 - 3) + 3;
    var start = Math.random();

    // hanging
    hanging(totalItems, i, lenght, start);

    bbiTL.fromTo("#item" + i, lenght, { y: -($("#item" + i).height() / 3) }, { ease: Bounce.easeOut, y: 0 }, start);
}

// item hanging

function hanging(totalItems, i, lenght, start) {
    var hangOffset = 0.3;
    var hangStart = start + lenght - 0.2;
    var delay = Math.random() * 3 + 1;
    var rotation = -((1 / lenght) * 3);
    bbiTL.to(
        "#item" + i,
        hangOffset,
        {
            rotation: rotation,
            transformOrigin: "0% 0%",
            repeatDelay: 0,
            ease: Back.easeOut.config(2),
            repeat: -1,
        },
        hangStart / 3
    );
    bbiTL.to(
        "#item" + i,
        10,
        {
            rotation: 0,
            transformOrigin: "0% 0%",
            ease: Elastic.easeOut.config(2.5, 0.1),
            repeatDelay: hangOffset,
            repeat: -1,
        },
        (hangStart + hangOffset) / 3
    );
    console.log(rotation);
}

function happyNewYear() {
    for (var h = 1; h <= 16; ++h) {
        var leters = h * 0.1;
        bbiTL.fromTo(
            ".happy_" + h,
            0.2,
            { scale: -1, opacity: 0 },
            { scale: 1, ease: Back.easeOut.config(1.4), opacity: 1 },
            leters + 4
        );
    }
}

// snow
var canvas = document.getElementById("snow"),
    ctx = canvas.getContext("2d"),
    width = (ctx.canvas.width = canvas.offsetWidth),
    height = (ctx.canvas.height = canvas.offsetHeight),
    animFrame =
        window.requestAnimationFrame ||
        window.mozRequestAnimationFrame ||
        window.webkitRequestAnimationFrame ||
        window.msRequestAnimationFrame,
    snowflakes = [];

window.onresize = function () {
    width = ctx.canvas.width = canvas.offsetWidth;
    height = ctx.canvas.height = canvas.offsetHeight;

    for (var i = 0; i < snowflakes.length; i++) {
        snowflakes[i].resized();
    }
};

function update() {
    for (var i = 0; i < snowflakes.length; i++) {
        snowflakes[i].update();
    }
}

function Snow() {
    this.x = random(0, width);
    this.y = random(-height, 0);
    this.radius = random(0.5, 3.0);
    this.speed = random(0.5, 2.0);
    this.wind = random(-0.1, 1.0);
    this.isResized = false;

    this.updateData = function () {
        this.x = random(0, width);
        this.y = random(-height, 0);
    };

    this.resized = function () {
        this.isResized = true;
    };
}

Snow.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.closePath();
};

Snow.prototype.update = function () {
    this.y += this.speed;
    this.x += this.wind;

    if (this.y > ctx.canvas.height) {
        if (this.isResized) {
            this.updateData();
            this.isResized = false;
        } else {
            this.y = 0;
            this.x = random(0, width);
        }
    }
};

function createSnow(count) {
    for (var i = 0; i < count; i++) {
        snowflakes[i] = new Snow();
    }
}

function draw() {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    for (var i = 0; i < snowflakes.length; i++) {
        snowflakes[i].draw();
    }
}

function loop() {
    draw();
    update();
    animFrame(loop);
}

function random(min, max) {
    var rand = (min + Math.random() * (max - min)).toFixed(1);
    rand = Math.round(rand);
    return rand;
}

createSnow(200);
loop();

//----------tree----------
// MorphSVGPlugin.convertToPath("polygon");
// Khi tài liệu đã sẵn sàng
document.addEventListener("DOMContentLoaded", function () {
    // Sử dụng MorphSVGPlugin để chuyển đổi polygon thành đường path
    MorphSVGPlugin.convertToPath("polygon");

    // Tạo hiệu ứng với GSAP sau khi chuyển đổi
    gsap.from("#polygon", {
        duration: 2,
        scale: 0.5,
        rotation: 360,
        transformOrigin: "50% 50%",
        ease: "elastic.out(1, 0.5)"
    });
});

var xmlns = "http://www.w3.org/2000/svg",
    xlinkns = "http://www.w3.org/1999/xlink",
    select = function (s) {
        return document.querySelector(s);
    },
    selectAll = function (s) {
        return document.querySelectorAll(s);
    },
    pContainer = select(".pContainer"),
    mainSVG = select(".mainSVG"),
    star = select("#star"),
    sparkle = select(".sparkle"),
    tree = select("#tree"),
    showParticle = true,
    particleColorArray = [
        "#E8F6F8",
        "#ACE8F8",
        "#F6FBFE",
        "#A2CBDC",
        "#B74551",
        "#5DBA72",
        "#910B28",
        "#910B28",
        "#446D39",
    ],
    particleTypeArray = ["#star", "#circ", "#cross", "#heart"],
    // particleTypeArray = ['#star'],
    particlePool = [],
    particleCount = 0,
    numParticles = 201;

gsap.set("svg", {
    visibility: "visible",
});

gsap.set(sparkle, {
    transformOrigin: "50% 50%",
    y: -100,
});

let getSVGPoints = (path) => {
    let arr = [];
    var rawPath = MotionPathPlugin.getRawPath(path)[0];
    rawPath.forEach((el, value) => {
        let obj = {};
        obj.x = rawPath[value * 2];
        obj.y = rawPath[value * 2 + 1];
        if (value % 2) {
            arr.push(obj);
        }
        //console.log(value)
    });

    return arr;
};
let treePath = getSVGPoints(".treePath"),
    treeBottomPath = getSVGPoints(".treeBottomPath"),
    mainTl = gsap.timeline({ delay: 0, repeat: 0 }),
    starTl;

function flicker(p) {
    gsap.killTweensOf(p, { opacity: true });
    gsap.fromTo(
        p,
        {
            opacity: 1,
        },
        {
            duration: 0.07,
            opacity: Math.random(),
            repeat: -1,
        }
    );
}

function createParticles() {
    var i = numParticles,
        p,
        particleTl,
        step = numParticles / treePath.length,
        pos;
    while (--i > -1) {
        p = select(particleTypeArray[i % particleTypeArray.length]).cloneNode(true);
        mainSVG.appendChild(p);
        p.setAttribute("fill", particleColorArray[i % particleColorArray.length]);
        p.setAttribute("class", "particle");
        particlePool.push(p);
        //hide them initially
        gsap.set(p, {
            x: -100,
            y: -100,
            transformOrigin: "50% 50%",
        });
    }
}

var getScale = gsap.utils.random(0.5, 3, 0.001, true);

function playParticle(p) {
    if (!showParticle) {
        return;
    }
    var p = particlePool[particleCount];
    gsap.set(p, {
        x: gsap.getProperty(".pContainer", "x"),
        y: gsap.getProperty(".pContainer", "y"),
        scale: getScale(),
    });
    var tl = gsap.timeline();
    tl.to(p, {
        duration: gsap.utils.random(0.61, 6),
        physics2D: {
            velocity: gsap.utils.random(-23, 23),
            angle: gsap.utils.random(-180, 180),
            gravity: gsap.utils.random(-6, 50),
        },
        scale: 0,
        rotation: gsap.utils.random(-123, 360),
        ease: "power1",
        onStart: flicker,
        onStartParams: [p],
        onRepeat: (p) => {
            gsap.set(p, {
                scale: getScale(),
            });
        },
        onRepeatParams: [p],
    });

    particleCount++;
    particleCount = particleCount >= numParticles ? 0 : particleCount;
}

function drawStar() {
    starTl = gsap.timeline({ onUpdate: playParticle });
    starTl
        .to(".pContainer, .sparkle", {
            duration: 6,
            motionPath: {
                path: ".treePath",
                autoRotate: false,
            },
            ease: "linear",
        })
        .to(".pContainer, .sparkle", {
            duration: 1,
            onStart: function () {
                showParticle = false;
            },
            x: treeBottomPath[0].x,
            y: treeBottomPath[0].y,
        })
        .to(
            ".pContainer, .sparkle",
            {
                duration: 2,
                onStart: function () {
                    showParticle = true;
                },
                motionPath: {
                    path: ".treeBottomPath",
                    autoRotate: false,
                },
                ease: "linear",
            },
            "-=0"
        )
        .from(
            ".treeBottomMask",
            {
                duration: 2,
                drawSVG: "0% 0%",
                stroke: "#FFF",
                ease: "linear",
            },
            "-=2"
        );
}

createParticles();
drawStar();

mainTl
    .from([".treePathMask", ".treePotMask"], {
        duration: 6,
        drawSVG: "0% 0%",
        stroke: "#FFF",
        stagger: {
            each: 6,
        },
        duration: gsap.utils.wrap([6, 1, 2]),
        ease: "linear",
    })
    .from(
        ".treeStar",
        {
            duration: 3,
            scaleY: 0,
            scaleX: 0.15,
            transformOrigin: "50% 50%",
            ease: "elastic(1,0.5)",
        },
        "-=4"
    )

    .to(
        ".sparkle",
        {
            duration: 3,
            opacity: 0,
            ease: "rough({strength: 2, points: 100, template: linear, taper: both, randomize: true, clamp: false})",
        },
        "-=0"
    )
    .to(
        ".treeStarOutline",
        {
            duration: 1,
            opacity: 1,
            ease: "rough({strength: 2, points: 16, template: linear, taper: none, randomize: true, clamp: false})",
        },
        "+=1"
    );

mainTl.add(starTl, 0);
gsap.globalTimeline.timeScale(1.5);

// $(document).ready(function () {
//     var $card = $(".card"),
//         $bgCard = $(".bgCard"),
//         $icon = $(".icon"),
//         cartPageBottomP = document.querySelector(".cart-page-bottom p"),
//         cartPageBottomH4 = document.querySelector(".cart-page-bottom h4");
//     let textTitle = "Gửi Dili ! ";
//     let charArrTitle = textTitle.split("");
//     let text =
//     " Merry Christmas! 🎄✨ Chúc mừng bạn đã vượt qua kỳ thi vừa rồi! Giáng sinh này, hãy dành thời gian để thư giãn và tận hưởng không khí an lành, ấm áp bên những người thân yêu. Hy vọng mùa lễ hội sẽ mang đến cho bạn thật nhiều niềm vui, hạnh phúc và tiếp thêm động lực cho những mục tiêu sắp tới. Chúc bạn một Giáng sinh tràn đầy yêu thương và một năm mới thành công rực rỡ! 🎅❤️"
//     let charArrContent = text.split("");
//     var currentIndexTitle = 0;
//     var currentIndexContent = 0;
//     var textIntervalTitle;
//     var textIntervalContent;
//     function resetText() {
//         clearInterval(textIntervalTitle);
//         clearInterval(textIntervalContent);
//         cartPageBottomH4.textContent = "";
//         cartPageBottomP.textContent = "";
//         currentIndexTitle = 0;
//         currentIndexContent = 0;
//     }

//     $card.on("click", function () {
//         $(this).toggleClass("is-opened");
//         if ($card.hasClass("is-opened")) {
//             textIntervalTitle = setInterval(function () {
//                 if (currentIndexTitle < charArrTitle.length) {
//                     cartPageBottomH4.textContent += charArrTitle[currentIndexTitle];
//                     currentIndexTitle++;
//                     console.log(currentIndexTitle);
//                 } else {
//                     clearInterval(textIntervalTitle);
//                     textIntervalContent = setInterval(function () {
//                         if (currentIndexContent < charArrContent.length) {
//                             cartPageBottomP.textContent += charArrContent[currentIndexContent];
//                             currentIndexContent++;
//                             console.log(currentIndexContent);
//                         } else {
//                             clearInterval(textIntervalContent);
//                         }
//                     }, 100);
//                 }
//             }, 100);
//          } else {
//             resetText();
//         }
//     });

//     $(".centerer").on("click", function () {
//         $card.fadeIn();
//         $bgCard.fadeIn();
//         $icon.fadeIn();
//     });

//     $(".fa-xmark").on("click", function () {
//         $card.fadeOut();
//         $bgCard.fadeOut();
//         $icon.fadeOut();
//         $card.removeClass("is-opened");
//         resetText();
//     });
// });


$(document).ready(function () {
    var $card = $(".card"),
        $bgCard = $(".bgCard"),
        $icon = $(".icon"),
        cartPageBottomP = document.querySelector(".cart-page-bottom p"),
        cartPageBottomH4 = document.querySelector(".cart-page-bottom h4");

    // =====================================================
    // CẤU HÌNH NỘI DUNG RIÊNG CHO TỪNG MẬT KHẨU
    // Mỗi người nhận hỗ trợ:
    // - photos: ảnh chính trong thiệp (fallback lần lượt)
    // - title, content: tiêu đề & lời chúc trong thiệp
    // - albumTitle: tiêu đề hiển thị ở trang Album kỷ niệm
    // - gallery: mảng các khung ảnh gồm:
    //     + type: "polaroid" { src, fallbackSrcs?, label?, caption?, sticker?, tilt? }
    //     + type: "strip"    { title?, sticker?, tilt?, items: [{ src, caption?, objectPosition? }] }
    //   (Đặt gallery: [] nếu muốn ẩn nút Xem album ảnh;
    //    bỏ qua gallery để tự động tạo khung mặc định từ photos.)
    // Bạn có thể thay thêm ảnh riêng vào thư mục ./images/ và cập nhật src tại đây.
    // =====================================================
    var cardConfigs = {
        dh: {
            recipientName: "Hiền Ú",
            albumTitle: "Kỷ niệm Giáng sinh của Hiền Ú",
            photos: ["./images/HIEN.png", "./images/HIEN.jpg", "./images/HIEN.jpeg"],
            title: "Gửi Hiền Ú của anh ❤️!",
            content:
                "Chúc Hiền Ú của anh một mùa Giáng Sinh thật an lành, ấm áp và tràn đầy niềm vui! Mong rằng em sẽ luôn cười thật tươi, gặp thật nhiều điều ngọt ngào trong mùa lễ hội này và năm mới sắp tới. Thương em nhiều lắm! Merry Christmas! 🎄✨",
            gallery: [
                {
                    type: "polaroid",
                    src: "./images/HIEN.png",
                    fallbackSrcs: ["./images/diemhien/hien-1.jpg"],
                    label: "Merry Christmas",
                    caption: "Khoảnh khắc rạng rỡ mùa Noel ✨",
                    sticker: "gingerbread",
                    tilt: -2.4,
                },
                {
                    type: "polaroid",
                    src: "./images/diemhien/hien-1.jpg",
                    label: "Merry Christmas",
                    caption: "Selfie siêu cưng cùng bé mèo 🐱",
                    sticker: "holly",
                    tilt: 2.0,
                    objectPosition: "center center",
                },
                {
                    type: "strip",
                    title: "Hoa xinh tự tay làm 💐",
                    sticker: "reindeer",
                    tilt: -1.8,
                    items: [
                        {
                            src: "./images/diemhien/hien-2.jpg",
                            caption: "Bó hoa hồng đỏ & cúc trắng rực rỡ 🌹",
                            objectPosition: "center center",
                        },
                        {
                            src: "./images/diemhien/hien-3.jpg",
                            caption: "Bó hoa ruy băng hồng đỏ ngọt ngào 🎀",
                            objectPosition: "center center",
                        },
                        {
                            src: "./images/diemhien/hien-4.jpg",
                            caption: "Bó hoa bướm xinh làm suốt 4 tiếng 🦋",
                            objectPosition: "center center",
                        },
                    ],
                },
                {
                    type: "polaroid",
                    src: "./images/diemhien/hien-6.jpg",
                    label: "Merry Christmas",
                    caption: "Bó hoa kẽm nhung tự làm hihi 🧡",
                    sticker: "star",
                    tilt: 2.2,
                    objectPosition: "center center",
                },
                {
                    type: "strip",
                    title: "Góc gấu bông đáng yêu 🧸",
                    sticker: "reindeer",
                    tilt: 1.7,
                    items: [
                        {
                            src: "./images/diemhien/hien-5.jpg",
                            caption: "Bé My Melody hồng siêu dễ thương 🎀",
                            objectPosition: "center center",
                        },
                        {
                            src: "./images/diemhien/hien-7.jpg",
                            caption: "Bé heo tròn mắt to cưng xỉu 🐷",
                            objectPosition: "center center",
                        },
                        {
                            src: "./images/diemhien/hien-8.jpg",
                            caption: "Gấu nâu khổng lồ và bé thỏ con 🧸🐰",
                            objectPosition: "center center",
                        },
                    ],
                },
            ],
        },
        ts: {
            recipientName: "Chị Sương Ú",
            albumTitle: "Kỷ niệm Giáng sinh của Chị Sương Ú",
            photos: ["./images/TSUONG.jpg", "./images/TSUONG.png", "./images/TSUONG.jpeg"],
            title: "Gửi Chị Sương Ú của tôi ❤️!",
            content:
                "Chúc Chị Sương Ú của tôi một mùa Giáng Sinh thật an lành, ấm áp và ngập tràn tiếng cười! Mong chị luôn cố gắng, mạnh mẽ hơn mỗi ngày, vượt qua mọi thử thách và luôn giữ nụ cười rạng rỡ nhất bên những người thân yêu. Merry Christmas! 🎄✨",
            gallery: [
                {
                    type: "polaroid",
                    src: "./images/thanhsuong/suong-10.jpg",
                    label: "Merry Christmas",
                    caption: "Rạng rỡ trong tà áo dài đỏ thắm ❤️",
                    sticker: "gingerbread",
                    tilt: -2.3,
                    objectPosition: "center 22%",
                },
                {
                    type: "polaroid",
                    src: "./images/thanhsuong/suong-2.jpg",
                    label: "Merry Christmas",
                    caption: "Nắng chiều dịu dàng bên khung cửa sổ ☀️",
                    sticker: "holly",
                    tilt: 2.0,
                    objectPosition: "center 35%",
                },
                {
                    type: "strip",
                    title: "Khoảnh khắc hạnh phúc 💍",
                    sticker: "reindeer",
                    tilt: -1.8,
                    items: [
                        {
                            src: "./images/thanhsuong/suong-6.jpg",
                            caption: "Nụ cười rạng ngời ngày chung đôi 💐",
                            objectPosition: "center 22%",
                        },
                        {
                            src: "./images/thanhsuong/suong-4.jpg",
                            caption: "Tay trong tay thật ngọt ngào ✨",
                            objectPosition: "center 25%",
                        },
                        {
                            src: "./images/thanhsuong/suong-5.jpg",
                            caption: "Luôn tươi cười rạng rỡ mỗi ngày ❤️",
                            objectPosition: "center 25%",
                        },
                    ],
                },
                {
                    type: "polaroid",
                    src: "./images/thanhsuong/suong-3.jpg",
                    label: "Merry Christmas",
                    caption: "Cầm máy ảnh film lưu giữ thanh xuân 📷",
                    sticker: "star",
                    tilt: 2.1,
                    objectPosition: "center 30%",
                },
                {
                    type: "strip",
                    title: "Những ngày chill thật xinh ✨",
                    sticker: "reindeer",
                    tilt: 1.6,
                    items: [
                        {
                            src: "./images/thanhsuong/suong-8.jpg",
                            caption: "Chill nhạc trên bãi cỏ xanh 🎧",
                            objectPosition: "center 40%",
                        },
                        {
                            src: "./images/thanhsuong/suong-7.jpg",
                            caption: "Góc quán cà phê vintage thật xinh ☕",
                            objectPosition: "center 20%",
                        },
                        {
                            src: "./images/thanhsuong/suong-9.jpg",
                            caption: "Dịu dàng dưới tán hoa vàng 🌼",
                            objectPosition: "center 25%",
                        },
                        {
                            src: "./images/thanhsuong/suong-1.jpg",
                            caption: "Selfie nhí nhảnh siêu cưng 💕",
                            objectPosition: "center 25%",
                        },
                    ],
                },
                {
                    type: "polaroid",
                    src: "./images/TSUONG.jpg",
                    fallbackSrcs: ["./images/thanhsuong/suong-5.jpg"],
                    label: "Merry Christmas",
                    caption: "Chúc một mùa lễ hội ngập tràn yêu thương 🎄",
                    sticker: "gingerbread",
                    tilt: -1.9,
                    objectPosition: "center 20%",
                },
            ],
        },
        hai: {
            recipientName: "Bà Má",
            albumTitle: "Kỷ niệm Giáng sinh của Bà Má",
            photos: ["./images/hai/hai-1.jpg", "./images/hai/hai-10.jpg"],
            title: "Gửi Bà Má ❤️!",
            content:
                "Chúc Bà Má một mùa Giáng Sinh thật an lành, ấm áp, luôn mạnh khỏe và vui vẻ mỗi ngày! Mong rằng mọi điều bình an và hạnh phúc nhất sẽ luôn đến với Bà Má trong mùa lễ hội này và năm mới sắp tới. Thương Bà Má nhiều lắm! Merry Christmas! 🎄✨",
            gallery: [
                {
                    type: "polaroid",
                    src: "./images/hai/hai-1.jpg",
                    label: "Merry Christmas",
                    caption: "Nụ cười ấm áp trong sắc áo đỏ ❤️",
                    sticker: "gingerbread",
                    tilt: -2.2,
                    objectPosition: "center 20%",
                },
                {
                    type: "polaroid",
                    src: "./images/hai/hai-10.jpg",
                    label: "Merry Christmas",
                    caption: "Khoảnh khắc cô dâu thật xinh đẹp 💐",
                    sticker: "holly",
                    tilt: 2.0,
                    objectPosition: "center 20%",
                },
                {
                    type: "strip",
                    title: "Ký ức thanh xuân tươi đẹp ✨",
                    sticker: "reindeer",
                    tilt: -1.7,
                    items: [
                        {
                            src: "./images/hai/hai-2.jpg",
                            caption: "Thanh xuân bên dòng thác nước 🌊",
                            objectPosition: "center 20%",
                        },
                        {
                            src: "./images/hai/hai-3.jpg",
                            caption: "Dưới tán ô giữa vườn hoa ☂️",
                            objectPosition: "center 25%",
                        },
                        {
                            src: "./images/hai/hai-5.jpg",
                            caption: "Đôi bạn trẻ năng động ngày ấy 🧢",
                            objectPosition: "center 20%",
                        },
                        {
                            src: "./images/hai/hai-9.jpg",
                            caption: "Những ngày tháng tuổi trẻ rực rỡ 🌼",
                            objectPosition: "center 25%",
                        },
                    ],
                },
                {
                    type: "polaroid",
                    src: "./images/hai/hai-7.jpg",
                    label: "Merry Christmas",
                    caption: "Chuyến đi biển ngập tràn nắng gió cùng gia đình 🌊",
                    sticker: "star",
                    tilt: 2.1,
                    objectPosition: "center 40%",
                },
                {
                    type: "strip",
                    title: "Những khoảnh khắc bình yên 🐾",
                    sticker: "reindeer",
                    tilt: 1.7,
                    items: [
                        {
                            src: "./images/hai/hai-12.jpg",
                            caption: "Chở bé cún nhỏ dạo quanh đồng quê 🚲",
                            objectPosition: "center 35%",
                        },
                        {
                            src: "./images/hai/hai-11.jpg",
                            caption: "Nụ cười hiền hòa bên hiên nhà 🏡",
                            objectPosition: "center 45%",
                        },
                        {
                            src: "./images/hai/hai-6.jpg",
                            caption: "Chơi đùa cùng người bạn bốn chân 🐶",
                            objectPosition: "center 35%",
                        },
                    ],
                },
                {
                    type: "polaroid",
                    src: "./images/hai/hai-8.jpg",
                    label: "Merry Christmas",
                    caption: "Khoảnh khắc nhí nhảnh siêu đáng yêu 🐱",
                    sticker: "gingerbread",
                    tilt: -2.0,
                    objectPosition: "center 35%",
                },
                {
                    type: "polaroid",
                    src: "./images/hai/hai-4.jpg",
                    label: "Merry Christmas",
                    caption: "Kỷ niệm đáng quý bên những người thân thương ❤️",
                    sticker: "holly",
                    tilt: 1.8,
                    objectPosition: "center 25%",
                },
            ],
        },
    };

    var charArrTitle = [];
    var charArrContent = [];
    var currentIndexTitle = 0;
    var currentIndexContent = 0;
    var textIntervalTitle;
    var textIntervalContent;
    var currentRecipientConfig = null;
    var currentGallery = [];
    var lightboxItems = [];
    var currentLightboxIndex = 0;
    var prefersReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resetText() {
        clearInterval(textIntervalTitle);
        clearInterval(textIntervalContent);
        cartPageBottomH4.textContent = "";
        cartPageBottomP.textContent = "";
        currentIndexTitle = 0;
        currentIndexContent = 0;
    }

    var $passwordModal = $("#passwordModal"),
        $passwordBox = $passwordModal.find(".password-box"),
        $passwordInput = $("#passwordInput"),
        $passwordError = $("#passwordError"),
        $cardPhoto = $("#cardPhoto"),
        $cardNextBtn = $("#cardNextBtn"),
        $memoryBoard = $("#memoryBoard"),
        $memoryBoardTitle = $("#memoryBoardTitle"),
        $memoryPhotoCount = $("#memoryPhotoCount"),
        $memoryBoardGrid = $("#memoryBoardGrid"),
        $memoryEmptyState = $("#memoryEmptyState"),
        $memoryBackBtn = $("#memoryBackBtn"),
        $memoryLightbox = $("#memoryLightbox"),
        $lightboxImg = $("#lightboxImg"),
        $lightboxError = $("#lightboxError"),
        $lightboxCaption = $("#lightboxCaption"),
        $lightboxCounter = $("#lightboxCounter"),
        $lightboxPrevBtn = $("#lightboxPrevBtn"),
        $lightboxNextBtn = $("#lightboxNextBtn"),
        $lightboxCloseBtn = $("#lightboxCloseBtn");

    function getStickerSvg(name) {
        if (name === "gingerbread") {
            return (
                '<svg viewBox="0 0 48 48" aria-hidden="true">' +
                '<circle cx="24" cy="13" r="8" fill="#c67d3b"/>' +
                '<rect x="15" y="20" width="18" height="16" rx="7" fill="#c67d3b"/>' +
                '<rect x="7" y="21" width="12" height="6" rx="3" transform="rotate(-12 13 24)" fill="#c67d3b"/>' +
                '<rect x="29" y="21" width="12" height="6" rx="3" transform="rotate(12 35 24)" fill="#c67d3b"/>' +
                '<rect x="15" y="32" width="7" height="12" rx="3.5" fill="#c67d3b"/>' +
                '<rect x="26" y="32" width="7" height="12" rx="3.5" fill="#c67d3b"/>' +
                '<circle cx="21" cy="12" r="1.4" fill="#fff"/>' +
                '<circle cx="27" cy="12" r="1.4" fill="#fff"/>' +
                '<path d="M21 15.8c1.5 1.4 4.5 1.4 6 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
                '<circle cx="24" cy="24" r="1.7" fill="#d9383a"/>' +
                '<circle cx="24" cy="29.5" r="1.7" fill="#2e8b57"/>' +
                "</svg>"
            );
        }
        if (name === "holly") {
            return (
                '<svg viewBox="0 0 48 48" aria-hidden="true">' +
                '<path d="M24 24C16 14 8 15 6 24c6 2 9 7 18 0z" fill="#2d7a46"/>' +
                '<path d="M24 24c8-10 16-9 18 0-6 2-9 7-18 0z" fill="#3a9456"/>' +
                '<circle cx="24" cy="24" r="3.4" fill="#d62839"/>' +
                '<circle cx="20.5" cy="27.5" r="3" fill="#b81d2c"/>' +
                '<circle cx="27.5" cy="27.5" r="3" fill="#e63946"/>' +
                "</svg>"
            );
        }
        return (
            '<svg viewBox="0 0 48 48" aria-hidden="true">' +
            '<path d="M24 6l4.6 10.6L40 18l-8.6 7.5L34 37l-10-5.8L14 37l2.6-11.5L8 18l11.4-1.4z" fill="#e4a93b"/>' +
            '<circle cx="24" cy="22" r="3" fill="#fff4cf" opacity="0.8"/>' +
            "</svg>"
        );
    }

    function getReindeerHeaderSvg() {
        return (
            '<svg class="photostrip-reindeer" viewBox="0 0 64 58" aria-hidden="true">' +
            '<path d="M21 20C17 13 13 9 10 5M16 14l-5 1M19 10l2-5" stroke="#8a5a3b" stroke-width="3" stroke-linecap="round" fill="none"/>' +
            '<path d="M43 20C47 13 51 9 54 5M48 14l5 1M45 10l-2-5" stroke="#8a5a3b" stroke-width="3" stroke-linecap="round" fill="none"/>' +
            '<ellipse cx="17" cy="25" rx="6" ry="3.5" transform="rotate(-22 17 25)" fill="#b97a4b"/>' +
            '<ellipse cx="47" cy="25" rx="6" ry="3.5" transform="rotate(22 47 25)" fill="#b97a4b"/>' +
            '<ellipse cx="32" cy="34" rx="15" ry="14" fill="#c78752"/>' +
            '<ellipse cx="32" cy="39" rx="9" ry="7" fill="#f3d8bc"/>' +
            '<circle cx="26.5" cy="30" r="2.1" fill="#3a2117"/>' +
            '<circle cx="37.5" cy="30" r="2.1" fill="#3a2117"/>' +
            '<circle cx="32" cy="36.5" r="3.6" fill="#d92b3a"/>' +
            '<path d="M29 42c1.8 1.5 4.2 1.5 6 0" stroke="#7c472c" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
            "</svg>"
        );
    }

    function getOrnamentSvg(sideClass) {
        return (
            '<svg class="photostrip-ornament ' +
            sideClass +
            '" viewBox="0 0 18 28" aria-hidden="true">' +
            '<line x1="9" y1="0" x2="9" y2="12" stroke="#c89a7a" stroke-width="1.4"/>' +
            '<circle cx="9" cy="18" r="6" fill="#c72b3c"/>' +
            '<circle cx="7" cy="16" r="1.6" fill="#ffd8dd" opacity="0.8"/>' +
            "</svg>"
        );
    }

    function resolveRecipientGallery(config) {
        if (!config) return [];
        if (Array.isArray(config.gallery)) {
            return config.gallery.filter(function (entry) {
                if (!entry || typeof entry !== "object") return false;
                if (entry.type === "strip") {
                    return (
                        Array.isArray(entry.items) &&
                        entry.items.some(function (sub) {
                            return sub && typeof sub.src === "string" && sub.src.trim() !== "";
                        })
                    );
                }
                return typeof entry.src === "string" && entry.src.trim() !== "";
            });
        }
        if (Array.isArray(config.photos) && config.photos.length > 0) {
            return [
                {
                    type: "polaroid",
                    src: config.photos[0],
                    fallbackSrcs: config.photos.slice(1),
                    label: "Merry Christmas",
                    caption: config.title || "Kỷ niệm Giáng sinh",
                    sticker: "gingerbread",
                    tilt: -1.8,
                },
            ];
        }
        return [];
    }

    function attachImageWithFallback(imgEl, containerEl, sources, fallbackMessage) {
        var list = (sources || []).filter(Boolean);
        var idx = 0;

        function showPlaceholder() {
            imgEl.hidden = true;
            if (!containerEl.querySelector(".photo-fallback")) {
                var ph = document.createElement("div");
                ph.className = "photo-fallback";
                ph.innerHTML =
                    '<i class="fa-regular fa-image" aria-hidden="true"></i><span>' +
                    (fallbackMessage || "Ảnh chưa sẵn sàng") +
                    "</span>";
                containerEl.appendChild(ph);
            }
        }

        if (list.length === 0) {
            showPlaceholder();
            return;
        }

        imgEl.onerror = function () {
            idx++;
            if (idx < list.length) {
                imgEl.src = list[idx];
            } else {
                showPlaceholder();
            }
        };
        imgEl.src = list[0];
    }

    function buildMemoryBoard(config) {
        currentGallery = resolveRecipientGallery(config);
        lightboxItems = [];
        $memoryBoardGrid.empty();

        var boardTitle =
            (config && (config.albumTitle || (config.recipientName ? "Album của " + config.recipientName : ""))) ||
            "Album kỷ niệm Giáng sinh";
        $memoryBoardTitle.text(boardTitle);

        if (currentGallery.length === 0) {
            $memoryPhotoCount.text("0 ảnh");
            $memoryEmptyState.prop("hidden", false);
            return;
        }

        $memoryEmptyState.prop("hidden", true);

        var colLeft = document.createElement("div");
        colLeft.className = "memory-col";
        var colRight = document.createElement("div");
        colRight.className = "memory-col";

        var leftWeight = 0;
        var rightWeight = 0;
        var defaultTilts = [-2.4, 1.9, -1.7, 2.2, -1.5, 2.0];
        var defaultStickers = ["gingerbread", "holly", "star"];

        currentGallery.forEach(function (entry, entryIdx) {
            var baseTilt =
                typeof entry.tilt === "number"
                    ? entry.tilt
                    : defaultTilts[entryIdx % defaultTilts.length];
            var tilt = window.innerWidth <= 540 ? +(baseTilt * 0.55).toFixed(2) : baseTilt;
            var wrap = document.createElement("div");
            wrap.className = "memory-item-wrap";
            wrap.setAttribute("role", "listitem");
            wrap.style.setProperty("--tilt", tilt + "deg");
            wrap.style.setProperty("--enter-delay", entryIdx * 110 + "ms");
            wrap.style.setProperty("--float-duration", (5.8 + (entryIdx % 3) * 1.1).toFixed(1) + "s");
            wrap.style.setProperty("--float-delay", (entryIdx * 0.45).toFixed(2) + "s");

            var floatInner = document.createElement("div");
            floatInner.className = "memory-item-float";

            var tape = document.createElement("span");
            tape.className = "memory-tape";
            tape.setAttribute("aria-hidden", "true");
            tape.style.setProperty("--tape-rot", (entryIdx % 2 === 0 ? -2.2 : 2.1) + "deg");

            var itemWeight = 1;

            if (entry.type === "strip") {
                var validSlots = (entry.items || []).filter(function (s) {
                    return s && typeof s.src === "string" && s.src.trim() !== "";
                });
                itemWeight = Math.max(1.8, validSlots.length * 0.65);

                var stripCard = document.createElement("article");
                stripCard.className = "memory-frame photostrip-card";
                stripCard.appendChild(tape);

                var header = document.createElement("div");
                header.className = "photostrip-header";
                header.innerHTML =
                    getOrnamentSvg("is-left") +
                    getReindeerHeaderSvg() +
                    getOrnamentSvg("is-right");
                stripCard.appendChild(header);

                var slotsWrap = document.createElement("div");
                slotsWrap.className = "photostrip-slots";

                validSlots.forEach(function (slot, slotIdx) {
                    var flatIndex = lightboxItems.length;
                    var slotCaption = slot.caption || entry.title || "Kỷ niệm Giáng sinh";
                    lightboxItems.push({
                        src: slot.src,
                        fallbackSrcs: slot.fallbackSrcs || [],
                        caption: slotCaption,
                        sourceLabel: "Photostrip • Ảnh " + (slotIdx + 1) + "/" + validSlots.length,
                    });

                    var slotBtn = document.createElement("button");
                    slotBtn.type = "button";
                    slotBtn.className = "photostrip-slot";
                    slotBtn.setAttribute("aria-label", "Mở ảnh: " + slotCaption);

                    var slotImg = document.createElement("img");
                    slotImg.alt = slotCaption;
                    slotImg.loading = "lazy";
                    if (slot.objectPosition) {
                        slotImg.style.objectPosition = slot.objectPosition;
                    }
                    slotBtn.appendChild(slotImg);

                    var idxBadge = document.createElement("span");
                    idxBadge.className = "photostrip-slot-index";
                    idxBadge.textContent = slotIdx + 1 + "/" + validSlots.length;
                    slotBtn.appendChild(idxBadge);

                    attachImageWithFallback(
                        slotImg,
                        slotBtn,
                        [slot.src].concat(slot.fallbackSrcs || []),
                        "Không tải được ảnh"
                    );

                    slotBtn.addEventListener("click", function () {
                        openLightbox(flatIndex);
                    });

                    slotsWrap.appendChild(slotBtn);
                });

                stripCard.appendChild(slotsWrap);

                if (entry.title) {
                    var stripFooter = document.createElement("div");
                    stripFooter.className = "photostrip-footer";
                    stripFooter.textContent = entry.title;
                    stripCard.appendChild(stripFooter);
                }

                floatInner.appendChild(stripCard);
            } else {
                var flatIdx = lightboxItems.length;
                var caption = entry.caption || entry.label || "Merry Christmas";
                lightboxItems.push({
                    src: entry.src,
                    fallbackSrcs: entry.fallbackSrcs || [],
                    caption: caption,
                    sourceLabel: "Polaroid",
                });

                var polaroidBtn = document.createElement("button");
                polaroidBtn.type = "button";
                polaroidBtn.className = "memory-frame polaroid-card";
                polaroidBtn.setAttribute("aria-label", "Mở ảnh: " + caption);
                polaroidBtn.appendChild(tape);

                var photoBox = document.createElement("div");
                photoBox.className = "polaroid-photo-box";

                var img = document.createElement("img");
                img.alt = caption;
                img.loading = "lazy";
                if (entry.objectPosition) {
                    img.style.objectPosition = entry.objectPosition;
                }
                photoBox.appendChild(img);
                attachImageWithFallback(
                    img,
                    photoBox,
                    [entry.src].concat(entry.fallbackSrcs || []),
                    "Không tải được ảnh"
                );
                polaroidBtn.appendChild(photoBox);

                var chin = document.createElement("div");
                chin.className = "polaroid-chin";

                var stickerName = entry.sticker || defaultStickers[entryIdx % defaultStickers.length];
                var stickerWrap = document.createElement("span");
                stickerWrap.className =
                    "polaroid-sticker" + (entryIdx % 2 === 1 ? " is-right" : "");
                stickerWrap.innerHTML = getStickerSvg(stickerName);
                chin.appendChild(stickerWrap);

                var scriptText = document.createElement("span");
                scriptText.className = "polaroid-script";
                scriptText.textContent = entry.label || "Merry Christmas";
                chin.appendChild(scriptText);

                if (entry.caption) {
                    var subCaption = document.createElement("span");
                    subCaption.className = "polaroid-caption";
                    subCaption.textContent = entry.caption;
                    chin.appendChild(subCaption);
                }

                polaroidBtn.appendChild(chin);
                polaroidBtn.addEventListener("click", function () {
                    openLightbox(flatIdx);
                });

                floatInner.appendChild(polaroidBtn);
            }

            wrap.appendChild(floatInner);

            if (leftWeight <= rightWeight) {
                colLeft.appendChild(wrap);
                leftWeight += itemWeight;
            } else {
                colRight.appendChild(wrap);
                rightWeight += itemWeight;
            }
        });

        $memoryBoardGrid.append(colLeft, colRight);
        $memoryPhotoCount.textContent = lightboxItems.length + " ảnh";
    }

    // Hiệu ứng tuyết rơi Giáng sinh trong Photo Memory Board
    var memorySnowRaf = null;
    var memoryParticles = [];
    var memoryCanvas = document.getElementById("memorySnowCanvas");
    var memoryCtx = memoryCanvas ? memoryCanvas.getContext("2d") : null;

    function resizeMemoryCanvas() {
        if (!memoryCanvas) return;
        memoryCanvas.width = window.innerWidth;
        memoryCanvas.height = window.innerHeight;
    }

    function createMemoryFlake(randomY) {
        var isCrystal = Math.random() < 0.18;
        var speedScale = prefersReducedMotion ? 0.45 : 1;
        return {
            x: Math.random() * memoryCanvas.width,
            y: randomY ? Math.random() * memoryCanvas.height : -(Math.random() * 24 + 6),
            r: isCrystal ? Math.random() * 3.5 + 3.5 : Math.random() * 3.0 + 1.2,
            speedY: (isCrystal ? Math.random() * 0.9 + 0.55 : Math.random() * 1.45 + 0.55) * speedScale,
            driftX: (Math.random() - 0.5) * 0.45 * speedScale,
            swayAmp: (Math.random() * 0.75 + 0.25) * speedScale,
            swayAngle: Math.random() * Math.PI * 2,
            swaySpeed: (Math.random() * 0.02 + 0.008) * speedScale,
            spin: Math.random() * Math.PI * 2,
            spinSpeed: (Math.random() - 0.5) * 0.025 * speedScale,
            alpha: isCrystal ? Math.random() * 0.35 + 0.55 : Math.random() * 0.45 + 0.45,
            isCrystal: isCrystal,
        };
    }

    function initMemoryParticles() {
        if (!memoryCanvas) return;
        resizeMemoryCanvas();
        memoryParticles = [];
        var isMobile = window.innerWidth <= 640;
        var baseCount = isMobile
            ? Math.min(75, Math.max(50, Math.floor(window.innerWidth / 6)))
            : Math.min(180, Math.max(100, Math.floor(window.innerWidth / 8)));
        var count = prefersReducedMotion ? Math.round(baseCount * 0.6) : baseCount;
        for (var p = 0; p < count; p++) {
            memoryParticles.push(createMemoryFlake(true));
        }
    }

    function drawSnowflakeCrystal(ctx, x, y, r, angle, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.strokeStyle = "rgba(255, 255, 255, " + alpha + ")";
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        for (var arm = 0; arm < 6; arm++) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -r);
            ctx.moveTo(0, -r * 0.6);
            ctx.lineTo(r * 0.28, -r * 0.82);
            ctx.moveTo(0, -r * 0.6);
            ctx.lineTo(-r * 0.28, -r * 0.82);
            ctx.stroke();
            ctx.rotate(Math.PI / 3);
        }
        ctx.restore();
    }

    function renderMemoryParticles() {
        if (!memoryCtx || !memoryCanvas) return;
        memoryCtx.clearRect(0, 0, memoryCanvas.width, memoryCanvas.height);
        for (var p = 0; p < memoryParticles.length; p++) {
            var pt = memoryParticles[p];
            pt.swayAngle += pt.swaySpeed;
            pt.spin += pt.spinSpeed;
            pt.y += pt.speedY;
            pt.x += pt.driftX + Math.sin(pt.swayAngle) * pt.swayAmp;

            if (pt.y > memoryCanvas.height + 12) {
                memoryParticles[p] = createMemoryFlake(false);
                continue;
            }
            if (pt.x < -12) pt.x = memoryCanvas.width + 12;
            if (pt.x > memoryCanvas.width + 12) pt.x = -12;

            if (pt.isCrystal) {
                drawSnowflakeCrystal(memoryCtx, pt.x, pt.y, pt.r, pt.spin, pt.alpha);
            } else {
                memoryCtx.beginPath();
                memoryCtx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
                memoryCtx.fillStyle = "rgba(255, 255, 255, " + pt.alpha + ")";
                memoryCtx.fill();
            }
        }
        memorySnowRaf = window.requestAnimationFrame(renderMemoryParticles);
    }

    function startMemorySnow() {
        if (!memoryCtx || !memoryCanvas) return;
        memoryCanvas.classList.add("is-active");
        if (memorySnowRaf) return;
        initMemoryParticles();
        renderMemoryParticles();
    }

    function stopMemorySnow() {
        if (memorySnowRaf) {
            window.cancelAnimationFrame(memorySnowRaf);
            memorySnowRaf = null;
        }
        if (memoryCanvas) {
            memoryCanvas.classList.remove("is-active");
        }
        if (memoryCtx && memoryCanvas) {
            memoryCtx.clearRect(0, 0, memoryCanvas.width, memoryCanvas.height);
        }
    }

    window.addEventListener("resize", function () {
        if ($memoryBoard.hasClass("is-active")) {
            resizeMemoryCanvas();
        }
    });

    // Subtle pointer parallax on desktop (respects prefers-reduced-motion)
    if (!prefersReducedMotion) {
        $memoryBoard.on("mousemove", function (e) {
            if (window.innerWidth < 768) return;
            var nx = e.clientX / window.innerWidth - 0.5;
            var ny = e.clientY / window.innerHeight - 0.5;
            var items = $memoryBoardGrid[0].querySelectorAll(".memory-item-wrap");
            for (var k = 0; k < items.length; k++) {
                var depth = (k % 3) * 2.5 + 3;
                items[k].style.setProperty("--px", (nx * depth).toFixed(1) + "px");
                items[k].style.setProperty("--py", (ny * depth).toFixed(1) + "px");
            }
        });
    }

    function openMemoryBoard() {
        if (!currentRecipientConfig) return;
        buildMemoryBoard(currentRecipientConfig);
        $memoryBoard.scrollTop(0);
        $memoryBoard.addClass("is-active").attr("aria-hidden", "false");
        startMemorySnow();

        var items = $memoryBoardGrid[0].querySelectorAll(".memory-item-wrap");
        window.requestAnimationFrame(function () {
            for (var k = 0; k < items.length; k++) {
                items[k].classList.add("is-entered");
            }
        });
        $memoryBackBtn.trigger("focus");
    }

    function closeMemoryBoard(returnFocusToCard) {
        closeLightbox();
        $memoryBoard.removeClass("is-active").attr("aria-hidden", "true");
        stopMemorySnow();
        if (returnFocusToCard && !$cardNextBtn.prop("hidden")) {
            $cardNextBtn.trigger("focus");
        }
    }

    function renderLightboxSlide(index) {
        if (lightboxItems.length === 0) return;
        currentLightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
        var item = lightboxItems[currentLightboxIndex];

        $lightboxError.prop("hidden", true);
        $lightboxImg.prop("hidden", false);

        var sources = [item.src].concat(item.fallbackSrcs || []).filter(Boolean);
        var srcIdx = 0;
        var imgNode = $lightboxImg[0];

        imgNode.onerror = function () {
            srcIdx++;
            if (srcIdx < sources.length) {
                imgNode.src = sources[srcIdx];
            } else {
                $lightboxImg.prop("hidden", true);
                $lightboxError.prop("hidden", false);
            }
        };
        imgNode.alt = item.caption || "Ảnh kỷ niệm";
        imgNode.src = sources[0] || "";

        $lightboxCaption.text(item.caption || "");
        var counterText = currentLightboxIndex + 1 + " / " + lightboxItems.length;
        if (item.sourceLabel && item.sourceLabel.indexOf("Photostrip") === 0) {
            counterText += "  •  " + item.sourceLabel;
        }
        $lightboxCounter.text(counterText);

        var hasMultiple = lightboxItems.length > 1;
        $lightboxPrevBtn.prop("hidden", !hasMultiple);
        $lightboxNextBtn.prop("hidden", !hasMultiple);
    }

    function openLightbox(index) {
        if (lightboxItems.length === 0) return;
        renderLightboxSlide(index);
        $memoryLightbox.addClass("is-open").attr("aria-hidden", "false");
        $lightboxCloseBtn.trigger("focus");
    }

    function closeLightbox() {
        if (!$memoryLightbox.hasClass("is-open")) return;
        $memoryLightbox.removeClass("is-open").attr("aria-hidden", "true");
    }

    function setCardPhotoWithFallback(sources) {
        var idx = 0;
        $cardPhoto.off("error").on("error", function () {
            idx++;
            if (idx < sources.length) {
                $(this).attr("src", sources[idx]);
            }
        });
        $cardPhoto.attr("src", sources[0]);
    }

    function applyCardConfig(config) {
        currentRecipientConfig = config;
        resetText();
        $card.removeClass("is-opened");
        setCardPhotoWithFallback(config.photos);
        charArrTitle = Array.from(config.title);
        charArrContent = Array.from(config.content);

        var resolvedGallery = resolveRecipientGallery(config);
        $cardNextBtn.prop("hidden", resolvedGallery.length === 0);
    }

    function openPasswordModal() {
        $passwordInput.val("");
        $passwordError.text("");
        $bgCard.fadeIn(200);
        $passwordModal.addClass("is-visible");
        setTimeout(function () {
            $passwordInput.trigger("focus");
        }, 50);
    }

    function closePasswordModal() {
        $passwordModal.removeClass("is-visible");
        $bgCard.fadeOut(200);
        $passwordInput.val("");
        $passwordError.text("");
    }

    function submitPassword() {
        var pass = ($passwordInput.val() || "").trim().toLowerCase();
        if (cardConfigs[pass]) {
            applyCardConfig(cardConfigs[pass]);
            $passwordModal.removeClass("is-visible");
            $passwordInput.val("");
            $passwordError.text("");
            $card.fadeIn();
            $bgCard.fadeIn();
            $icon.fadeIn();
        } else {
            $passwordError.text("Mật khẩu không đúng, thử lại nhé!");
            $passwordBox.removeClass("shake");
            void $passwordBox[0].offsetWidth;
            $passwordBox.addClass("shake");
            $passwordInput.trigger("focus").trigger("select");
        }
    }

    // Hiển thị ô nhập pass khi click vào .centerer (Click me!)
    $(".centerer").on("click", function (e) {
        e.preventDefault();
        openPasswordModal();
    });

    $("#passwordSubmit").on("click", submitPassword);

    $passwordInput.on("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            submitPassword();
        } else if (e.key === "Escape") {
            closePasswordModal();
        }
    });

    $("#passwordClose").on("click", closePasswordModal);

    $passwordModal.on("click", function (e) {
        if (e.target === this) {
            closePasswordModal();
        }
    });

    // Nút Next bên trong thiệp -> chuyển sang Photo Memory Board
    $cardNextBtn.on("click", function (e) {
        e.stopPropagation();
        openMemoryBoard();
    });

    $memoryBackBtn.on("click", function () {
        closeMemoryBoard(true);
    });

    // Lightbox controls
    $lightboxCloseBtn.on("click", closeLightbox);
    $lightboxPrevBtn.on("click", function () {
        renderLightboxSlide(currentLightboxIndex - 1);
    });
    $lightboxNextBtn.on("click", function () {
        renderLightboxSlide(currentLightboxIndex + 1);
    });

    $memoryLightbox.on("click", function (e) {
        if (e.target === this) {
            closeLightbox();
        }
    });

    // Touch swipe cho Lightbox trên mobile
    var touchStartX = 0;
    $memoryLightbox.on("touchstart", function (e) {
        if (e.originalEvent.touches && e.originalEvent.touches.length === 1) {
            touchStartX = e.originalEvent.touches[0].clientX;
        }
    });
    $memoryLightbox.on("touchend", function (e) {
        if (!e.originalEvent.changedTouches || lightboxItems.length <= 1) return;
        var deltaX = e.originalEvent.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 45) {
            renderLightboxSlide(deltaX > 0 ? currentLightboxIndex - 1 : currentLightboxIndex + 1);
        }
    });

    // Phím tắt ESC / Prev / Next cho Lightbox và Memory Board
    $(document).on("keydown", function (e) {
        if ($memoryLightbox.hasClass("is-open")) {
            if (e.key === "Escape") {
                closeLightbox();
            } else if (e.key === "ArrowLeft") {
                renderLightboxSlide(currentLightboxIndex - 1);
            } else if (e.key === "ArrowRight") {
                renderLightboxSlide(currentLightboxIndex + 1);
            }
        } else if ($memoryBoard.hasClass("is-active") && e.key === "Escape") {
            closeMemoryBoard(true);
        }
    });

    // Sự kiện click vào thẻ .card để chạy hiệu ứng text
    $card.on("click", function () {
        $(this).toggleClass("is-opened");
        if ($card.hasClass("is-opened")) {
            textIntervalTitle = setInterval(function () {
                if (currentIndexTitle < charArrTitle.length) {
                    cartPageBottomH4.textContent += charArrTitle[currentIndexTitle];
                    currentIndexTitle++;
                } else {
                    clearInterval(textIntervalTitle);
                    textIntervalContent = setInterval(function () {
                        if (currentIndexContent < charArrContent.length) {
                            cartPageBottomP.textContent += charArrContent[currentIndexContent];
                            currentIndexContent++;
                        } else {
                            clearInterval(textIntervalContent);
                        }
                    }, 100);
                }
            }, 100);
        } else {
            resetText();
        }
    });

    // Đóng các thẻ khi click vào biểu tượng .fa-xmark của thiệp
    $(".icon .fa-xmark").on("click", function () {
        closeMemoryBoard(false);
        $card.fadeOut();      // Ẩn thẻ .card
        $bgCard.fadeOut();    // Ẩn thẻ .bgCard
        $icon.fadeOut();      // Ẩn thẻ .icon
        $card.removeClass("is-opened");  // Gỡ bỏ class 'is-opened'
        resetText();  // Reset text
    });
});
