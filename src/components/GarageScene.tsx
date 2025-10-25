export function GarageScene() {
  return (
    <div className="group relative w-full flex-1 overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-6 shadow-[0_40px_140px_rgba(15,23,42,0.6)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,175,255,0.18),transparent_62%)] transition duration-700 group-hover:opacity-100 group-hover:[transform:scale(1.02)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 bottom-16 top-8 rounded-[2.25rem] border border-white/10 bg-gradient-to-b from-white/4 via-white/2 to-white/[0.03] backdrop-blur-xl transition duration-700 group-hover:border-white/20 group-hover:shadow-[0_45px_120px_rgba(118,197,255,0.28)]"
      />
      <div className="relative aspect-[20/13] w-full">
        <svg
          viewBox="0 0 1200 780"
          role="img"
          aria-labelledby="garage-title garage-desc"
          className="h-full w-full"
        >
          <title id="garage-title">
            Anime mechanic detailing his Honda 350cc in a neon-lit garage
          </title>
          <desc id="garage-desc">
            A young anime-inspired detailer cleans his wet and shining Honda 350
            motorcycle with a microfiber cloth, water bucket, and shampoo spray
            inside a stylised garage.
          </desc>
          <defs>
            <linearGradient id="garage-night" x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#0f1739" />
              <stop offset="55%" stopColor="#101831" />
              <stop offset="100%" stopColor="#0a0f23" />
            </linearGradient>
            <linearGradient id="floor-sheen" x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#131d35" />
              <stop offset="70%" stopColor="#0c141f" />
              <stop offset="100%" stopColor="#060a11" />
            </linearGradient>
            <linearGradient id="bike-body" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#f44f7d" />
              <stop offset="45%" stopColor="#f4585d" />
              <stop offset="100%" stopColor="#ffd28f" />
            </linearGradient>
            <linearGradient id="bike-metal" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#f5f8ff" />
              <stop offset="100%" stopColor="#9fb3d7" />
            </linearGradient>
            <linearGradient id="character-suit" x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#213b7d" />
              <stop offset="100%" stopColor="#162954" />
            </linearGradient>
            <linearGradient id="spray-liquid" x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#89d5ff" />
              <stop offset="100%" stopColor="#4db5ff" />
            </linearGradient>
            <radialGradient
              id="spotlight"
              cx="50%"
              cy="20%"
              r="60%"
              fx="50%"
              fy="20%"
            >
              <stop offset="0%" stopColor="#7cc7ff" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#4e7fff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0f1632" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="wheel-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#74baff" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#1c2948" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#060a14" stopOpacity="0.95" />
            </radialGradient>
            <filter id="soft-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="1200" height="780" fill="url(#garage-night)" />
          <rect
            width="1200"
            height="780"
            fill="url(#spotlight)"
            opacity="0.6"
            filter="url(#soft-glow)"
          />
          <g opacity="0.18">
            <g fill="none" stroke="#1e2745" strokeWidth="2">
              {Array.from({ length: 12 }).map((_, index) => (
                <line
                  key={`v-${index}`}
                  x1={100 + index * 90}
                  x2={100 + index * 90}
                  y1={120}
                  y2={540}
                />
              ))}
              {Array.from({ length: 6 }).map((_, index) => (
                <line
                  key={`h-${index}`}
                  x1={90}
                  x2={1110}
                  y1={160 + index * 75}
                  y2={160 + index * 75}
                />
              ))}
            </g>
          </g>
          <rect
            x="0"
            y="520"
            width="1200"
            height="260"
            fill="url(#floor-sheen)"
          />
          <g opacity="0.28" filter="url(#soft-glow)">
            <ellipse cx="460" cy="590" rx="420" ry="90" fill="#0e1a2f" />
            <ellipse cx="820" cy="620" rx="360" ry="84" fill="#0d1728" />
          </g>
          <g>
            <path
              d="M260 500 C180 480 180 440 260 440 L940 440 C1020 440 1020 480 940 500 Z"
              fill="#111a2b"
              opacity="0.45"
            />
            <path
              d="M280 250 H920 C950 250 960 260 960 290 V430 H240 V290 C240 260 250 250 280 250 Z"
              fill="#141f33"
            />
            <rect
              x="270"
              y="280"
              width="650"
              height="120"
              rx="18"
              fill="#1a2741"
              stroke="#293761"
              strokeWidth="4"
            />
            <g opacity="0.4" stroke="#324472" strokeWidth="3">
              <line x1="310" x2="310" y1="280" y2="400" />
              <line x1="650" x2="650" y1="280" y2="400" />
              <line x1="780" x2="780" y1="280" y2="400" />
            </g>
          </g>
          <g filter="url(#soft-glow)" opacity="0.2">
            <ellipse cx="610" cy="240" rx="360" ry="120" fill="#4c7ffe" />
          </g>
          <g id="bike">
            <ellipse
              cx="470"
              cy="590"
              rx="120"
              ry="55"
              fill="#050910"
              opacity="0.7"
            />
            <ellipse
              cx="830"
              cy="600"
              rx="120"
              ry="55"
              fill="#050910"
              opacity="0.7"
            />
            <g>
              <circle cx="470" cy="520" r="120" fill="url(#wheel-glow)" />
              <circle cx="470" cy="520" r="78" fill="#101b28" stroke="#4e79ba" />
              <circle
                cx="470"
                cy="520"
                r="46"
                fill="#253754"
                stroke="#94b2df"
                strokeWidth="4"
              />
              <circle cx="830" cy="540" r="110" fill="url(#wheel-glow)" />
              <circle cx="830" cy="540" r="70" fill="#101b28" stroke="#4e79ba" />
              <circle
                cx="830"
                cy="540"
                r="38"
                fill="#253754"
                stroke="#94b2df"
                strokeWidth="4"
              />
              <path
                d="M480 386 C530 350 620 330 690 340 L840 360 C920 370 950 430 920 470 L900 495 C880 520 830 540 780 540 H580 C520 540 480 520 450 500 L410 470 C370 440 380 400 430 392 Z"
                fill="url(#bike-body)"
              />
              <path
                d="M520 428 C580 396 660 372 726 372 C770 372 868 384 898 410 C930 438 896 470 842 480 L618 520 C540 534 468 490 452 460 C438 432 456 412 520 428 Z"
                fill="#ffefde"
                opacity="0.12"
              />
              <path
                d="M516 410 C548 384 612 362 666 360 C710 358 804 366 842 388 C882 412 862 450 812 460 L606 500 C552 510 496 480 478 452 C464 430 480 420 516 410 Z"
                fill="url(#bike-metal)"
                opacity="0.9"
              />
              <rect
                x="550"
                y="465"
                width="200"
                height="45"
                rx="16"
                fill="#0f1a27"
                stroke="#192a41"
                strokeWidth="4"
              />
              <path
                d="M650 420 L736 420 C760 420 780 438 780 460 C780 485 758 500 730 500 L638 500 C604 500 584 476 592 452 C600 434 622 420 650 420 Z"
                fill="#102035"
              />
              <path
                d="M720 360 C730 344 764 332 784 334 C828 338 874 356 894 374 C914 392 906 416 888 424 L868 430 C836 438 808 430 790 420 L742 394 C724 384 710 374 720 360 Z"
                fill="#141f2e"
              />
              <path
                d="M446 472 L468 484 C486 494 500 502 520 502 L560 500 C580 498 594 492 610 470 C626 448 656 430 686 432 L732 440 C752 444 758 454 746 464 C726 478 706 484 654 496 L560 520 C510 530 460 510 436 486 C416 468 424 458 446 472 Z"
                fill="#2a3856"
                opacity="0.8"
              />
              <path
                d="M620 350 C630 334 684 316 720 314 C768 312 822 324 848 346 C876 368 866 392 840 398 L806 404 C764 410 732 400 702 380 L648 350 C628 338 612 340 620 350 Z"
                fill="#f8b4c6"
                opacity="0.45"
              />
            </g>
            <g className="bike-shine">
              <rect
                x="400"
                y="360"
                width="620"
                height="220"
                fill="url(#bike-metal)"
                opacity="0.22"
              />
            </g>
            <g>
              <ellipse
                cx="720"
                cy="502"
                rx="40"
                ry="16"
                fill="#5bc0ff"
                opacity="0.24"
              />
              <path
                d="M696 490 L744 490 C754 490 762 498 762 508 C762 518 754 526 744 526 L696 526 C686 526 678 518 678 508 C678 498 686 490 696 490 Z"
                fill="#17243a"
                stroke="#314467"
                strokeWidth="3"
              />
              <circle cx="712" cy="506" r="10" fill="#4db5ff" opacity="0.6" />
            </g>
          </g>
          <g id="character">
            <ellipse cx="348" cy="600" rx="80" ry="36" fill="#050910" />
            <path
              d="M360 340 C384 320 420 318 444 342 C468 366 474 412 460 438 L440 474 L420 540 C412 568 388 586 360 586 C340 586 310 574 300 542 L280 476 C268 436 276 404 300 382 C316 366 340 362 360 340 Z"
              fill="url(#character-suit)"
            />
            <path
              d="M338 320 C338 288 360 264 388 264 C410 264 440 280 448 304 C456 328 448 352 432 360 L380 384 L340 356 C332 352 326 336 328 324 Z"
              fill="#ffb59c"
            />
            <path
              d="M344 304 C344 272 372 248 404 248 C432 248 456 268 456 300 C456 332 432 348 408 352 C382 356 344 340 344 304 Z"
              fill="#1e1a3b"
            />
            <path
              d="M356 348 C356 330 380 316 402 318 C420 320 432 332 432 350 C432 364 422 378 410 380 C394 382 356 366 356 348 Z"
              fill="#ffcab4"
            />
            <path
              d="M316 394 C328 380 350 374 368 380 C392 388 408 408 410 430 L414 474 C416 492 408 504 392 506 C372 510 356 502 344 488 L320 454 C308 436 306 410 316 394 Z"
              fill="#1f2f54"
            />
            <path
              className="cleaning-cloth"
              d="M310 500 L352 472 C364 464 378 466 388 476 L406 496 C418 510 414 528 398 534 L342 554 C328 560 312 552 306 538 L296 516 C290 504 298 508 310 500 Z"
              fill="#6ee7ff"
              stroke="#c3f2ff"
              strokeWidth="4"
            />
            <path
              d="M432 506 L472 468 L504 476 C518 480 520 490 510 500 L466 542 C450 558 424 562 404 552 C390 544 392 520 404 512 L420 504 C424 502 430 504 432 506 Z"
              fill="#2a3c62"
            />
            <circle cx="386" cy="310" r="6" fill="#0d1324" />
            <circle cx="404" cy="314" r="6" fill="#0d1324" />
            <path
              d="M380 332 C392 340 408 340 420 332"
              stroke="#11172a"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M366 300 C368 286 382 276 404 278 C422 280 438 292 440 308"
              stroke="#272044"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
          <g id="bucket">
            <ellipse cx="228" cy="598" rx="64" ry="28" fill="#050910" />
            <path
              d="M180 512 C180 484 208 468 228 468 C248 468 276 484 276 512 V566 C276 594 248 612 228 612 C208 612 180 594 180 566 Z"
              fill="#1f2d4a"
              stroke="#324466"
              strokeWidth="6"
            />
            <path
              d="M180 512 C180 540 208 556 228 556 C248 556 276 540 276 512"
              fill="#4db5ff"
              stroke="#89d5ff"
              strokeWidth="6"
            />
            <ellipse
              cx="228"
              cy="510"
              rx="48"
              ry="20"
              fill="#9be6ff"
              opacity="0.7"
            />
            <g className="wet-sparkle" opacity="0.6">
              <circle cx="200" cy="490" r="4" fill="#d9f8ff" />
              <circle cx="226" cy="482" r="3.5" fill="#d9f8ff" />
              <circle cx="254" cy="492" r="5" fill="#d9f8ff" />
            </g>
          </g>
          <g id="spray">
            <ellipse cx="1020" cy="576" rx="60" ry="26" fill="#050910" />
            <path
              d="M984 486 C984 470 998 458 1020 458 C1042 458 1056 470 1056 486 V548 C1056 564 1042 580 1020 580 C998 580 984 564 984 548 Z"
              fill="#1a2846"
              stroke="#2f4370"
              strokeWidth="6"
            />
            <rect
              x="990"
              y="438"
              width="60"
              height="40"
              rx="18"
              fill="url(#spray-liquid)"
            />
            <rect
              x="1002"
              y="412"
              width="36"
              height="24"
              rx="8"
              fill="#1c2441"
            />
            <path
              d="M1046 404 C1054 404 1060 410 1060 418 C1060 424 1054 430 1046 430 H1034 C1026 430 1020 424 1020 418 C1020 410 1026 404 1034 404 Z"
              fill="#0f1529"
            />
            <path
              d="M992 460 L960 432"
              stroke="#8ed4ff"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.6"
            />
            <g className="drip-trail" stroke="#a9e8ff" strokeWidth="4">
              <path
                d="M938 420 C950 428 964 438 976 452"
                fill="none"
                strokeLinecap="round"
              />
            </g>
            <g className="wet-sparkle" opacity="0.7">
              <circle cx="958" cy="438" r="6" fill="#d9f8ff" />
              <circle cx="980" cy="454" r="4" fill="#d9f8ff" />
            </g>
          </g>
          <g id="water-droplets" opacity="0.7">
            <path
              d="M560 360 C566 352 576 352 582 360 C588 368 586 378 578 384 C568 390 556 382 556 372 C556 368 558 364 560 360 Z"
              fill="#83d9ff"
            />
            <path
              d="M782 402 C788 394 798 394 804 402 C810 410 808 420 800 426 C790 432 778 424 778 414 C778 410 780 406 782 402 Z"
              fill="#83d9ff"
            />
            <path
              d="M640 438 C646 430 656 430 662 438 C668 446 666 456 658 462 C648 468 636 460 636 450 C636 446 638 442 640 438 Z"
              fill="#83d9ff"
            />
            <circle
              className="wet-sparkle"
              cx="620"
              cy="510"
              r="6"
              fill="#c9f2ff"
            />
            <circle
              className="wet-sparkle"
              cx="568"
              cy="488"
              r="4"
              fill="#c9f2ff"
            />
            <circle
              className="wet-sparkle"
              cx="816"
              cy="470"
              r="5"
              fill="#c9f2ff"
            />
          </g>
          <g opacity="0.14">
            <path
              d="M320 640 C360 660 420 668 480 664 C540 660 600 640 640 614"
              stroke="#5ec7ff"
              strokeWidth="14"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
