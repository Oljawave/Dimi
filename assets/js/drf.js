/* Shared header, menu, footer, birthday buttons and the dragonfly.
   To add a page to the menu, edit MENU. To add a birthday, edit YEARS. */
(function () {
    'use strict';

    var YEARS = [
        ['2023', 'hbd-2023.html'],
        ['2024', 'hbd.html'],
        ['2025', 'hbd-2025.html'],
        ['2026', 'hbd-2026.html']
    ];

    // [section, [[heading or '', [[label, link], ...]], ...]]
    var MENU = [
        ['Birthdays', [['', YEARS.map(function (y) { return ['HBD ' + y[0], y[1]]; })]]],
        ['First updates', [['', [
            ['Foreword', 'disclaimer.html'], ['About Dimana', 'about.html'], ['About Olzhas', 'olzhas.html'],
            ['Places', 'places.html'], ['Desire', 'desire.html'], ['Music', 'music.html']
        ]]]],
        ['Second updates', [
            ['', [['Thoughts', 'thoughts.html'], ['Letter', 'letter.html'], ['Month', 'month.html'], ['Once', 'dream.html']]],
            ['Other', [['Story', 'story.html'], ['Something', 'songs.html'], ['Direction', 'additional.html'],
                ['Savior', 'dreams.html'], ['Moments', 'memory.html'], ['Helpers', 'helpers.html']]],
            ['Attachments', [['Notebook', 'kakvo.html'], ['Poezia', 'poezia.html'], ['Habit', 'habit.html'],
                ['Monologue', 'monologue.html'], ['Excerpt', 'excerpt.html'], ['What?', 'what.html'],
                ['Coincidence?', 'coincidence.html']]],
            ['Notes', [['Video', 'video.html'], ['Scenario', 'scenario.html'], ['Notes', 'notes.html']]]
        ]],
        ['Days', [['', [
            ['29.02', 'winter.html'], ['01.03', 'nauryz.html'], ['05.03', 'uni.html'], ['11.03', 'rus.html'],
            ['19.03', 'ethno.html'], ['22.03', 'holiday.html'], ['25.03', 'today.html'], ['10.04', 'ramadan.html'],
            ['09.05', 'astana.html'], ['11.05', 'escape.html'], ['05.06 (special)', 'one.html'], ['10.06', 'diploma.html'],
            ['16.06', 'usual.html'], ['17.07', 'error.html'], ['24.07', 'anotherone.html'], ['08.08', 'pirozhok.html'],
            ['17.08', 'fact.html'], ['28.08 (scary)', 'fact.html']
        ]]]]
    ];

    // Traced line by line from assets/images/parallax-1.jpg, in its 1920x1200 coordinates.
    var ART = {
        "wings": [
                {
                        "d": "M1113.8 340.0C1107.1 340.6 1100.6 343.0 1094.0 344.8C1087.4 346.5 1080.8 348.7 1074.2 350.8C1067.7 352.8 1061.1 355.0 1054.5 357.2C1047.9 359.5 1041.4 361.8 1034.8 364.2C1028.1 366.8 1021.4 369.6 1014.8 372.2C1008.1 374.9 1001.6 377.6 995.0 380.2C988.4 382.9 980.7 384.1 975.2 388.2C969.8 392.4 963.3 399.5 962.5 405.2C961.7 411.0 966.3 417.5 970.2 422.5C974.2 427.5 980.3 433.2 986.2 435.0C992.2 436.8 999.4 433.7 1006.0 433.0C1012.6 432.3 1019.2 431.9 1025.8 431.0C1032.3 430.1 1038.9 428.9 1045.5 427.8C1052.1 426.6 1058.9 425.4 1065.5 424.0C1072.1 422.6 1078.7 421.0 1085.2 419.2C1091.8 417.5 1098.4 415.6 1105.0 413.2C1111.6 410.9 1118.1 408.7 1124.8 405.0C1131.4 401.3 1139.0 396.6 1144.8 391.0C1150.5 385.4 1157.5 377.8 1159.0 371.2C1160.5 364.7 1157.7 356.5 1153.5 351.5C1149.3 346.5 1140.4 342.9 1133.8 341.0C1127.1 339.1 1120.4 339.4 1113.8 340.0Z",
                        "root": "966 410",
                        "side": 1
                },
                {
                        "d": "M842.8 399.0C835.8 399.3 828.9 400.5 822.0 401.0C815.1 401.5 808.2 401.4 801.2 402.0C794.3 402.6 787.4 403.2 780.5 404.5C773.6 405.8 766.5 406.0 759.8 409.8C753.0 413.5 743.8 420.5 740.0 426.8C736.2 433.0 734.0 441.6 736.8 447.5C739.5 453.4 749.5 458.8 756.2 462.2C763.0 465.7 770.1 466.7 777.0 468.0C783.9 469.3 790.8 470.0 797.8 470.0C804.7 470.0 811.6 468.9 818.5 468.2C825.4 467.6 832.3 466.9 839.2 466.0C846.2 465.1 853.1 464.2 860.0 463.0C866.9 461.8 873.8 460.2 880.8 458.8C887.7 457.2 894.6 455.9 901.5 454.0C908.4 452.1 916.3 450.7 922.2 447.5C928.2 444.3 933.4 440.3 937.2 434.8C941.1 429.2 947.4 420.0 945.5 414.0C943.6 408.0 932.7 401.5 926.0 399.0C919.3 396.5 912.2 399.0 905.2 399.0C898.3 399.0 891.4 399.0 884.5 399.0C877.6 399.0 870.7 399.0 863.8 399.0C856.8 399.0 849.7 398.7 842.8 399.0Z",
                        "root": "944 420",
                        "side": -1
                },
                {
                        "d": "M1014.0 433.0C1007.2 433.2 999.9 433.2 993.8 435.0C987.6 436.8 980.8 438.7 977.0 443.5C973.2 448.3 969.7 457.0 971.2 463.8C972.8 470.5 980.4 479.2 986.2 484.2C992.1 489.3 999.7 491.3 1006.5 494.0C1013.3 496.7 1020.2 498.6 1027.0 500.5C1033.8 502.4 1040.5 503.9 1047.2 505.2C1054.0 506.6 1060.9 507.7 1067.8 508.5C1074.6 509.3 1081.5 509.9 1088.2 510.0C1095.0 510.1 1101.7 509.9 1108.5 509.0C1115.3 508.1 1124.6 508.5 1129.0 504.8C1133.4 501.0 1136.9 492.6 1134.8 486.5C1132.6 480.4 1122.5 473.3 1116.0 468.0C1109.5 462.7 1102.5 458.5 1095.8 454.5C1089.0 450.5 1082.0 446.8 1075.2 444.0C1068.5 441.2 1061.8 439.7 1055.0 438.0C1048.2 436.3 1041.3 434.8 1034.5 434.0C1027.7 433.2 1020.8 432.8 1014.0 433.0Z",
                        "root": "966 460",
                        "side": 1
                },
                {
                        "d": "M930.8 446.0C925.4 444.5 918.6 449.2 912.5 451.0C906.4 452.8 900.4 454.3 894.2 456.8C888.1 459.2 881.9 462.3 875.8 465.8C869.6 469.2 863.6 473.0 857.5 477.5C851.4 482.0 844.8 487.2 839.0 492.8C833.2 498.3 827.5 504.9 822.8 511.0C818.0 517.1 813.7 523.4 810.2 529.5C806.8 535.6 801.7 542.3 802.0 547.8C802.3 553.2 807.5 560.0 812.2 562.0C817.0 564.0 824.4 561.3 830.5 560.0C836.6 558.7 842.9 556.5 849.0 554.2C855.1 552.0 861.1 549.1 867.2 546.2C873.4 543.4 879.6 540.4 885.8 537.0C891.9 533.6 897.9 530.0 904.0 526.0C910.1 522.0 916.4 517.8 922.5 512.8C928.6 507.8 936.2 501.9 940.8 496.0C945.3 490.1 949.1 483.5 949.8 477.5C950.4 471.5 947.7 465.5 944.5 460.2C941.3 455.0 936.1 447.5 930.8 446.0Z",
                        "root": "944 468",
                        "side": -1
                }
        ],
        "body": [
                {
                        "d": "M941.0 319.0C937.9 318.9 934.6 319.8 931.8 321.5C928.9 323.2 925.5 326.4 923.8 329.2C922.0 332.1 921.1 335.4 921.0 338.5C920.9 341.6 921.3 344.8 923.0 347.8C924.7 350.8 928.1 354.6 931.0 356.5C933.9 358.4 937.2 359.0 940.2 359.0C943.3 359.0 946.6 358.4 949.5 356.8C952.4 355.1 956.0 351.8 957.8 349.0C959.5 346.2 959.9 342.8 960.0 339.8C960.1 336.7 959.9 333.5 958.2 330.5C956.6 327.5 953.1 323.9 950.2 322.0C947.4 320.1 944.1 319.1 941.0 319.0Z"
                },
                {
                        "d": "M940.8 360.0C937.2 361.5 933.1 365.9 931.0 369.2C928.9 372.6 928.5 376.6 928.0 380.2C927.5 383.9 927.5 387.6 928.2 391.2C929.0 394.9 930.1 398.9 932.5 402.2C934.9 405.6 939.0 409.7 942.5 411.2C946.0 412.8 950.2 412.9 953.8 411.5C957.2 410.1 961.3 406.2 963.5 403.0C965.7 399.8 966.4 395.7 967.0 392.0C967.6 388.3 967.7 384.7 967.0 381.0C966.3 377.3 965.2 373.4 962.8 370.0C960.2 366.6 955.7 362.2 952.0 360.5C948.3 358.8 944.2 358.5 940.8 360.0Z"
                },
                {
                        "d": "M950.8 414.0C947.4 415.2 943.4 420.3 941.2 423.8C939.1 427.2 938.3 430.9 937.8 434.5C937.2 438.1 937.1 441.7 937.8 445.2C938.4 448.8 939.4 452.6 941.8 456.0C944.1 459.4 948.3 464.3 951.8 465.5C955.2 466.7 959.0 464.6 962.5 463.2C966.0 461.9 970.1 460.2 972.5 457.5C974.9 454.8 976.2 450.3 977.0 446.8C977.8 443.2 977.8 439.6 977.0 436.0C976.2 432.4 974.8 428.5 972.2 425.2C969.7 422.0 965.1 418.4 961.5 416.5C957.9 414.6 954.1 412.8 950.8 414.0Z"
                },
                {
                        "d": "M966.8 466.0C962.5 465.6 956.8 467.6 953.8 470.5C950.7 473.4 949.5 479.0 948.5 483.2C947.5 487.5 947.8 491.9 948.0 496.2C948.2 500.6 948.4 505.1 949.8 509.5C951.1 513.9 952.9 518.8 956.0 522.5C959.1 526.2 964.2 531.5 968.5 532.0C972.8 532.5 978.4 528.6 981.5 525.2C984.6 521.9 986.1 516.4 987.0 512.0C987.9 507.6 987.3 503.3 987.0 499.0C986.7 494.7 986.6 490.3 985.2 486.0C983.9 481.7 982.1 476.3 979.0 473.0C975.9 469.7 971.0 466.4 966.8 466.0Z"
                },
                {
                        "d": "M968.8 533.0C964.8 534.7 961.2 541.5 959.2 546.0C957.3 550.5 957.2 555.3 957.0 560.0C956.8 564.7 957.2 569.5 958.0 574.2C958.8 579.0 959.5 583.6 961.8 588.2C964.0 592.9 967.3 599.4 971.2 602.2C975.2 605.1 981.5 606.9 985.5 605.2C989.5 603.6 993.1 596.8 995.0 592.2C996.9 587.8 996.8 583.0 997.0 578.2C997.2 573.5 996.7 568.7 996.0 564.0C995.3 559.3 994.9 554.7 992.8 550.0C990.6 545.3 987.0 538.8 983.0 536.0C979.0 533.2 972.7 531.3 968.8 533.0Z"
                },
                {
                        "d": "M976.5 607.0C972.0 607.9 966.5 613.2 963.5 617.2C960.5 621.3 959.2 626.6 958.2 631.2C957.3 635.9 957.8 640.5 958.0 645.2C958.2 650.0 958.2 654.8 959.8 659.5C961.3 664.2 963.9 670.3 967.5 673.5C971.1 676.7 977.0 679.6 981.5 678.8C986.0 677.9 991.7 672.4 994.8 668.2C997.8 664.1 999.0 658.7 1000.0 654.0C1001.0 649.3 1001.2 644.7 1001.0 640.0C1000.8 635.3 1000.5 630.7 998.8 626.0C997.0 621.3 994.5 615.2 990.8 612.0C987.0 608.8 981.0 606.1 976.5 607.0Z"
                },
                {
                        "d": "M974.8 680.0C970.6 681.5 966.1 687.1 963.5 691.2C960.9 695.4 959.8 700.2 959.0 704.8C958.2 709.2 958.6 713.8 959.0 718.2C959.4 722.7 959.7 727.1 961.5 731.5C963.3 735.9 966.3 742.1 970.0 744.8C973.7 747.4 979.3 749.0 983.5 747.5C987.7 746.0 992.3 740.2 995.0 736.0C997.7 731.8 998.7 727.0 999.5 722.5C1000.3 718.0 1000.4 713.5 1000.0 709.0C999.6 704.5 999.0 700.2 997.0 695.8C995.0 691.3 992.0 685.1 988.2 682.5C984.5 679.9 978.9 678.5 974.8 680.0Z"
                },
                {
                        "d": "M979.8 749.0C976.1 750.1 971.9 755.0 969.8 758.5C967.6 762.0 967.5 766.3 967.0 770.2C966.5 774.2 966.5 778.1 967.0 782.0C967.5 785.9 968.2 789.7 970.2 793.5C972.3 797.3 975.8 802.6 979.2 805.0C982.7 807.4 987.4 808.9 991.0 807.8C994.6 806.6 998.8 801.8 1001.0 798.2C1003.2 794.7 1004.0 790.4 1004.5 786.5C1005.0 782.6 1004.6 778.6 1004.0 774.8C1003.4 770.9 1002.8 767.1 1000.8 763.2C998.7 759.4 995.0 754.1 991.5 751.8C988.0 749.4 983.4 747.9 979.8 749.0Z"
                },
                {
                        "d": "M990.8 809.0C987.4 810.0 983.6 814.5 981.5 817.8C979.4 821.0 978.8 824.9 978.0 828.5C977.2 832.1 976.8 835.6 977.0 839.2C977.2 842.9 978.0 846.6 979.5 850.2C981.0 853.9 983.3 858.8 986.2 861.0C989.2 863.2 993.6 864.5 997.0 863.5C1000.4 862.5 1004.3 858.2 1006.5 855.0C1008.7 851.8 1009.5 847.6 1010.2 844.0C1011.0 840.4 1011.2 836.8 1011.0 833.2C1010.8 829.7 1010.3 826.1 1008.8 822.5C1007.2 818.9 1004.8 814.0 1001.8 811.8C998.8 809.5 994.1 808.0 990.8 809.0Z"
                },
                {
                        "d": "M994.8 865.0C991.4 866.0 987.4 870.5 985.2 873.8C983.1 877.0 982.7 880.9 982.0 884.5C981.3 888.1 980.8 891.7 981.0 895.2C981.2 898.8 981.6 902.4 983.2 906.0C984.9 909.6 987.7 914.5 990.8 916.8C993.8 919.0 998.2 920.3 1001.5 919.2C1004.8 918.2 1008.5 913.8 1010.8 910.5C1013.0 907.2 1014.0 903.3 1014.8 899.8C1015.5 896.2 1015.3 892.6 1015.0 889.0C1014.7 885.4 1014.6 881.8 1013.0 878.2C1011.4 874.7 1008.5 869.7 1005.5 867.5C1002.5 865.3 998.1 864.0 994.8 865.0Z"
                }
        ],
        "joints": [
                "972 532",
                "978 606",
                "979 679",
                "982 748",
                "989 808",
                "996 864"
        ],
        "neck": "944 359",
        "sky": [
                "M1090.5 266.0C1088.5 266.8 1086.1 269.0 1084.8 270.8C1083.4 272.5 1082.6 274.8 1082.2 276.8C1081.9 278.8 1082.0 280.8 1082.5 282.8C1083.0 284.8 1084.0 287.1 1085.5 288.8C1087.0 290.4 1089.3 292.0 1091.2 292.5C1093.2 293.0 1095.3 292.8 1097.2 292.0C1099.2 291.2 1101.5 289.7 1103.0 288.0C1104.5 286.3 1106.0 284.0 1106.5 282.0C1107.0 280.0 1106.9 278.2 1106.2 276.2C1105.6 274.3 1104.1 271.9 1102.5 270.2C1100.9 268.6 1098.5 267.0 1096.5 266.2C1094.5 265.5 1092.5 265.2 1090.5 266.0Z",
                "M630.1 281.1L630.0 300.5L613.1 323.8L640.5 319.9L659.8 333.8L660.9 331.2L657.9 312.4L669.8 292.1L648.4 294.0L632.5 281.0Z",
                "M1268.2 643.0L1267.0 664.5L1254.0 681.4L1252.1 686.8L1277.5 682.9L1297.5 696.9L1298.9 695.2L1295.9 675.4L1307.9 655.4L1306.2 654.0L1285.4 657.0Z",
                "M666.2 742.0C664.4 742.6 662.5 744.4 661.2 746.0C660.0 747.6 659.2 749.8 658.8 751.8C658.3 753.7 658.3 755.8 658.8 757.8C659.2 759.7 660.1 761.8 661.5 763.5C662.9 765.2 665.1 767.5 667.0 768.2C668.9 769.0 671.0 768.6 673.0 767.8C675.0 766.9 677.3 765.0 678.8 763.2C680.2 761.5 681.3 759.5 681.8 757.5C682.2 755.5 682.1 753.5 681.5 751.5C680.9 749.5 679.5 747.3 678.0 745.8C676.5 744.2 674.2 742.9 672.2 742.2C670.3 741.6 668.1 741.4 666.2 742.0Z",
                "M1247.2 778.0C1245.3 778.5 1242.9 780.5 1241.5 782.2C1240.1 784.0 1239.2 786.2 1238.8 788.2C1238.3 790.2 1238.6 792.2 1239.0 794.2C1239.4 796.2 1239.9 798.6 1241.2 800.2C1242.6 801.9 1245.0 803.5 1247.0 804.2C1249.0 805.0 1251.0 805.0 1253.0 804.5C1255.0 804.0 1257.4 802.6 1259.0 801.0C1260.6 799.4 1261.9 797.0 1262.5 795.0C1263.1 793.0 1263.3 791.0 1262.8 789.0C1262.2 787.0 1260.8 784.7 1259.2 783.0C1257.7 781.3 1255.2 779.8 1253.2 779.0C1251.2 778.2 1249.2 777.5 1247.2 778.0Z",
                "M1168.5 864.0C1166.6 864.7 1164.4 866.8 1163.0 868.5C1161.6 870.2 1160.7 872.5 1160.2 874.5C1159.8 876.5 1160.0 878.5 1160.5 880.5C1161.0 882.5 1162.1 884.9 1163.5 886.5C1164.9 888.1 1167.1 889.6 1169.0 890.2C1170.9 890.9 1173.0 891.0 1175.0 890.2C1177.0 889.5 1179.4 887.7 1181.0 886.0C1182.6 884.3 1184.2 882.0 1184.8 880.0C1185.3 878.0 1185.0 876.2 1184.2 874.2C1183.5 872.3 1182.1 869.9 1180.5 868.2C1178.9 866.6 1176.5 865.2 1174.5 864.5C1172.5 863.8 1170.4 863.3 1168.5 864.0Z",
                "M798.8 906.8C796.8 907.4 794.2 909.1 792.8 910.8C791.3 912.4 790.6 914.8 790.2 916.8C789.9 918.8 790.0 920.8 790.5 922.8C791.0 924.8 792.0 927.1 793.5 928.8C795.0 930.4 797.5 932.1 799.5 932.8C801.5 933.4 803.5 933.2 805.5 932.5C807.5 931.8 810.0 930.2 811.5 928.5C813.0 926.8 813.8 924.5 814.2 922.5C814.7 920.5 814.6 918.5 814.0 916.5C813.4 914.5 812.3 912.1 810.8 910.5C809.2 908.9 806.8 907.6 804.8 907.0C802.8 906.4 800.8 906.1 798.8 906.8Z"
        ]
};

    var here = location.pathname.split('/').pop() || 'index.html';
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
    function cur(href) { return href === here ? ' aria-current="page"' : ''; }
    function clamp(v, m) { return Math.max(-m, Math.min(m, v)); }
    function line(d, i) { return '<path class="l b" pathLength="1" style="--i:' + i + '" d="' + d + '"/>'; }

    /* ---------- header, menu, footer ---------- */
    function logo() {
        var all = ART.wings.concat(ART.body).map(function (p) { return p.d; }).join('');
        return '<a class="top-logo" href="index.html" aria-label="drf, home"><svg viewBox="722 305 450 630" aria-hidden="true">' +
            '<path d="' + all + '" fill="none" stroke="currentColor" stroke-width="20"/></svg>drf</a>';
    }

    each('[data-top]', function (el) {
        el.className = 'top';
        el.innerHTML = logo() + '<button class="top-btn" type="button" aria-haspopup="dialog">Menu</button>';

        var menu = document.createElement('dialog');
        menu.className = 'menu';
        menu.setAttribute('aria-label', 'Menu');
        menu.innerHTML = '<div class="top">' + logo() + '<button class="top-btn" type="button">Close</button></div><nav class="menu-body">' +
            MENU.map(function (s, i) {
                return '<details name="menu"' + (i ? '' : ' open') + '><summary>' + s[0] + '</summary>' + s[1].map(function (g) {
                    return (g[0] ? '<h3>' + g[0] + '</h3>' : '') + '<ul>' + g[1].map(function (p) {
                        return '<li><a href="' + p[1] + '"' + cur(p[1]) + '>' + p[0] + '</a></li>';
                    }).join('') + '</ul>';
                }).join('') + '</details>';
            }).join('') + '</nav>';
        document.body.appendChild(menu);

        el.querySelector('button').addEventListener('click', function () {
            menu.showModal();
            document.documentElement.style.overflow = 'hidden';
        });
        menu.querySelector('button').addEventListener('click', function () { menu.close(); });
        menu.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    });

    each('[data-end]', function (el) {
        el.className = 'end';
        el.innerHTML = '<span>© 2023–2026, designed by Oljawave</span><nav aria-label="Footer">' +
            (here === 'index.html' ? '' : '<a href="index.html">Home</a>') +
            '<a href="disclaimer.html">Foreword</a><a href="#top">Back to top</a></nav>';
    });

    each('[data-years]', function (el) {
        el.className = 'years-row';
        el.innerHTML = YEARS.map(function (y) {
            return '<li><a href="' + y[1] + '"' + cur(y[1]) + '><span>HBD</span><span>' + y[0] + '</span></a></li>';
        }).join('');
    });

    /* ---------- dragonfly: drag it, tap it, it always comes back to the drawing ---------- */
    each('[data-dragonfly]', function (el) {
        var pose = +el.getAttribute('data-dragonfly') || 0; // tilt in degrees; 0 is the full drawing with stars
        var TAIL = 4; // body[0] is the head, 1-3 the chest, the rest is the tail
        var tail = '';
        for (var i = ART.body.length - 1; i >= TAIL; i--) {
            tail = '<g class="t">' + tail + line(ART.body[i].d, i + 4) + '</g>';
        }
        el.className = 'df wait';
        el.innerHTML = '<svg viewBox="' + (pose ? '725 305 450 630' : '600 250 720 700') + '" role="img" aria-label="A hand-drawn dragonfly">' +
            (pose ? '' : ART.sky.map(function (d, n) { return '<path class="s" style="--i:' + n + '" d="' + d + '"/>'; }).join('')) +
            '<g class="grab"><g transform="rotate(' + pose + ' 957 600)">' + tail +
            ART.wings.map(function (w, n) { return '<g class="w">' + line(w.d, n + 3) + '</g>'; }).join('') +
            [3, 2, 1].map(function (n) { return line(ART.body[n].d, n); }).join('') +
            '<g class="h">' + line(ART.body[0].d, 0) + '</g></g></g></svg>';

        var svg = el.firstChild, grab = svg.querySelector('.grab'), head = svg.querySelector('.h');
        var wings = svg.querySelectorAll('.w');
        var segs = Array.prototype.map.call(svg.querySelectorAll('.t'), function (g, n) {
            return { g: g, j: ART.joints[n], a: 0, v: 0 };
        });

        function start() {
            el.className = 'df draw';
            setTimeout(function () { el.classList.remove('draw'); }, 1900);
        }
        // On the home page the drawing starts once the welcome window is closed.
        var welcome = document.getElementById('welcome');
        if (welcome && welcome.open) welcome.addEventListener('close', start);
        else if (document.readyState === 'complete') start();
        else addEventListener('load', start);

        var x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0, buzz = 0, held = null, raf = 0, seen = false, last = 0;

        function step(now) {
            var dt = Math.min((now - last) / 1000, .032) || .016;
            last = now;
            var k = held ? 260 : 55, c = held ? 26 : 8;
            vx += ((tx - x) * k - vx * c) * dt;
            vy += ((ty - y) * k - vy * c) * dt;
            x += vx * dt;
            y += vy * dt;
            buzz = Math.max(held ? .8 : 0, buzz - dt * .9);

            var t = now / 1000, idle = calm ? 0 : 1;
            segs.forEach(function (s, n) {
                var goal = idle * Math.sin(t * 1.3 - n * .55) * 1.5 + clamp(vx * .014, 9);
                s.v += ((goal - s.a) * (90 - n * 8) - s.v * 9) * dt;
                s.a += s.v * dt;
                s.g.setAttribute('transform', 'rotate(' + s.a.toFixed(2) + ' ' + s.j + ')');
            });

            ART.wings.forEach(function (w, n) {
                var beat = idle * (Math.sin(t * 46 + (n > 1 ? .9 : 0)) * 11 * buzz + Math.sin(t * 1.7 + n) * 1.2);
                wings[n].setAttribute('transform', 'rotate(' + (beat * w.side).toFixed(2) + ' ' + w.root + ')');
            });
            head.setAttribute('transform', 'rotate(' + clamp(vx * .03, 16).toFixed(2) + ' ' + ART.neck + ')');
            grab.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');

            var moving = held || buzz > 0 || Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > .5;
            raf = seen && (idle || moving) ? requestAnimationFrame(step) : 0;
        }

        function wake() {
            if (raf || !seen) return;
            last = performance.now();
            raf = requestAnimationFrame(step);
        }

        new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; wake(); }).observe(el);

        grab.addEventListener('pointerdown', function (e) {
            held = { x: e.clientX, y: e.clientY, s: svg.viewBox.baseVal.width / svg.getBoundingClientRect().width };
            grab.setPointerCapture(e.pointerId);
            el.classList.add('held');
            wake();
        });
        grab.addEventListener('pointermove', function (e) {
            if (!held) return;
            tx = (e.clientX - held.x) * held.s;
            ty = (e.clientY - held.y) * held.s;
        });
        function drop() {
            if (!held) return;
            held = null;
            tx = ty = 0;
            buzz = 1;
            el.classList.remove('held');
            wake();
        }
        grab.addEventListener('pointerup', drop);
        grab.addEventListener('pointercancel', drop); // the browser took over to scroll
    });
})();
