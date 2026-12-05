const studyChapters = [
  {
    "id": "course-1",
    "title": "Vectơ – Ma trận",
    "description": "Tọa độ vectơ, tích vô hướng, ma trận và các phép toán.",
    "aliases": [
      "vectors",
      "dot"
    ],
    "questions": [
      [
        "Cộng vectơ",
        "Cho u=(2,−1,3), v=(1,4,−2). Tính u+v.",
        "Cộng theo từng tọa độ: (3,3,1).",
        {
          "prompt": "Vectơ tổng u+v là gì?",
          "choices": ["(3,5,1)", "(3,3,1)", "(1,−5,5)"],
          "answer": 1
        }
      ],
      [
        "Tích vô hướng",
        "Cho u=(1,2,−1), v=(2,0,2). Tính u·v và xét vuông góc.",
        "u·v=2+0−2=0. Cả hai khác 0 nên vuông góc.",
        {
          "prompt": "Chọn kết luận về tích vô hướng và góc.",
          "choices": ["u·v=4; u và v không vuông góc.", "u·v=0; u và v cùng phương.", "u·v=0; u và v vuông góc."],
          "answer": 2
        }
      ],
      [
        "Chuyển vị",
        "Cho A=[[1,2,3],[4,5,6]]. Viết Aᵀ và cho biết kích thước.",
        "Đổi hàng thành cột: Aᵀ=[[1,4],[2,5],[3,6]], kích thước 3×2.",
        {
          "prompt": "Chọn ma trận chuyển vị và kích thước.",
          "choices": ["[[1,4],[2,5],[3,6]], cỡ 3×2", "[[1,4],[2,5],[3,6]], cỡ 2×3", "[[1,2,3],[4,5,6]], cỡ 2×3"],
          "answer": 0
        }
      ],
      [
        "Tích hai ma trận chữ nhật",
        "A=[[1,0,2],[0,1,−1]], B=[[1,2],[3,0],[2,1]]. Tính AB.",
        "Lấy từng hàng của A nhân từng cột của B: AB=[[5,4],[1,−1]].",
        {
          "prompt": "Tích AB bằng ma trận nào?",
          "choices": ["[[5,2],[1,1]]", "[[3,4],[5,−1]]", "[[5,4],[1,−1]]"],
          "answer": 2
        }
      ],
      [
        "Góc giữa hai vectơ",
        "Cho u=(1,1,0), v=(1,0,1). Tính góc giữa chúng.",
        "Tích vô hướng bằng 1, hai chuẩn cùng bằng √2. cosθ=1/2 nên θ=60°.",
        {
          "prompt": "Góc giữa u và v là bao nhiêu?",
          "choices": ["60°", "45°", "90°"],
          "answer": 0
        }
      ],
      [
        "Tìm ma trận chưa biết",
        "A=[[2,1],[1,0]], B=[[5,4],[2,1]]. Tìm X sao cho AX=B.",
        "Hàng 2 của AX bằng hàng 1 của X, nên hàng 1 của X là (2,1). Lấy hàng 1 của B trừ hai lần (2,1), được hàng 2 là (1,2).",
        {
          "prompt": "Ma trận X nào thỏa AX=B?",
          "choices": ["[[1,2],[2,1]]", "[[2,1],[1,2]]", "[[2,1],[3,3]]"],
          "answer": 1
        }
      ],
      [
        "Tích có thể đổi chỗ?",
        "Với A=[[1,0],[0,0]], B=[[0,1],[0,0]], tính AB và BA. Biết BA=O có suy ra AB=O?",
        "AB=B, BA=O. Thứ tự phép nhân thay đổi kết quả.",
        {
          "prompt": "Kết quả hai phép nhân là gì?",
          "choices": ["AB=O và BA=B", "AB=B và BA=O", "AB=BA=O"],
          "answer": 1
        }
      ],
      [
        "Độ dài của tổng",
        "Tìm mọi t để u=(t,1), v=(1,2) thỏa ‖u+v‖=‖u‖+‖v‖.",
        "Dấu bằng yêu cầu hai vectơ cùng hướng. u=kv và k≥0. Từ 1=2k suy ra k=t=1/2; vectơ ngược hướng sẽ không thỏa.",
        {
          "prompt": "Giá trị t nào thỏa dấu bằng?",
          "choices": ["t=1/2", "t=2", "t=−1/2"],
          "answer": 0
        }
      ],
      [
        "Điều chỉnh vị trí robot",
        "Robot đi u=(8,3), rồi v=(−2,4), đơn vị mét. Tính độ dời và khoảng cách thẳng đến gốc.",
        "Độ dời (6,7), khoảng cách √(36+49)=√85 m. Đây là độ dài của tổng vectơ.",
        {
          "prompt": "Độ dời và khoảng cách thẳng là gì?",
          "choices": ["(10,7) m và √149 m", "(6,7) m và 13 m", "(6,7) m và √85 m"],
          "answer": 2
        }
      ],
      [
        "Tổng tiền đơn hàng",
        "Hai nhóm mua lần lượt (2,3,1) và (1,0,4) đơn vị A,B,C. Đơn giá là (12,8,5) nghìn đồng. Dùng tích ma trận để tính tiền từng nhóm.",
        "Nhân ma trận số lượng với cột đơn giá: (2·12+3·8+1·5, 1·12+0·8+4·5)=(53,32) nghìn đồng.",
        {
          "prompt": "Mỗi nhóm trả bao nhiêu, theo thứ tự?",
          "choices": ["53 và 32 nghìn đồng", "32 và 53 nghìn đồng", "48 và 32 nghìn đồng"],
          "answer": 0
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Véc tơ"
      },
      {
        "type": "subsection",
        "text": "1. Biểu diễn tọa độ của một véc tơ"
      },
      {
        "type": "paragraph",
        "text": "Tọa độ mỗi véc tơ v trong ℝⁿ có 2 cách biểu diễn:"
      },
      {
        "type": "formula",
        "text": "Dạng hàng: v = (x₁, x₂, …, xₙ). Dạng cột: v = [x₁, x₂, …, xₙ]ᵀ."
      },
      {
        "type": "subsection",
        "text": "2. Phép toán véc tơ"
      },
      {
        "type": "paragraph",
        "text": "Cho hai véc tơ u = (x₁, …, xₙ) và v = (y₁, …, yₙ). Phép cộng và phép trừ thực hiện trên các tọa độ tương ứng. Nhân véc tơ với một số thực là nhân mọi tọa độ với số đó."
      },
      {
        "type": "formula",
        "text": "u + v = (x₁ + y₁, …, xₙ + yₙ),   u − v = (x₁ − y₁, …, xₙ − yₙ)."
      },
      {
        "type": "formula",
        "text": "ku = (kx₁, …, kxₙ),   u + kv = (x₁ + ky₁, …, xₙ + kyₙ)."
      },
      {
        "type": "model"
      },
      {
        "type": "formula",
        "text": "Tích vô hướng: u·v = x₁y₁ + ⋯ + xₙyₙ. Độ dài: ‖u‖ = √(x₁² + ⋯ + xₙ²)."
      },
      {
        "type": "section",
        "text": "II. Ma trận"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Một bảng gồm m·n số thực được xếp thành m hàng và n cột được gọi là một ma trận cỡ m × n. Dùng các chữ cái A, B, C, … để đặt tên cho ma trận. Phần tử aᵢⱼ nằm ở hàng thứ i, cột thứ j."
      },
      {
        "type": "formula",
        "text": "A = [aᵢⱼ]ₘₓₙ; hàng i là (aᵢ₁, …, aᵢₙ); cột j là (a₁ⱼ, …, aₘⱼ)ᵀ."
      },
      {
        "type": "subsection",
        "text": "2. Một số ma trận đặc biệt"
      },
      {
        "type": "paragraph",
        "text": "Ma trận vuông cấp n là ma trận cỡ n × n. Các phần tử aᵢᵢ lập nên đường chéo chính. Ma trận tam giác trên có các phần tử phía dưới đường chéo chính bằng 0. Ma trận tam giác dưới có các phần tử phía trên đường chéo chính bằng 0."
      },
      {
        "type": "paragraph",
        "text": "Ma trận đường chéo có các phần tử ngoài đường chéo chính bằng 0. Ma trận đơn vị I là ma trận đường chéo với mọi phần tử trên đường chéo bằng 1. Ma trận không O có mọi phần tử bằng 0."
      },
      {
        "type": "paragraph",
        "text": "Ma trận đối xứng thỏa aᵢⱼ = aⱼᵢ. Ma trận hoán vị thu được bằng cách hoán vị các hàng hoặc các cột của ma trận đơn vị."
      },
      {
        "type": "subsection",
        "text": "3. So sánh hai ma trận"
      },
      {
        "type": "paragraph",
        "text": "Hai ma trận cùng cỡ A = [aᵢⱼ] và B = [bᵢⱼ] bằng nhau nếu aᵢⱼ = bᵢⱼ với mọi i, j. Ta viết A = B."
      },
      {
        "type": "subsection",
        "text": "4. Phép toán ma trận"
      },
      {
        "type": "paragraph",
        "text": "Cộng và trừ hai ma trận cùng cỡ theo từng phần tử. Nhân ma trận với số thực k bằng cách nhân mỗi phần tử với k."
      },
      {
        "type": "formula",
        "text": "(A ± B)ᵢⱼ = aᵢⱼ ± bᵢⱼ,   (kA)ᵢⱼ = kaᵢⱼ."
      },
      {
        "type": "paragraph",
        "text": "Cho x là véc tơ cột n phần tử. Thành phần thứ i của Ax là tích vô hướng của hàng i của A với x. Cũng có thể xem Ax là tổ hợp tuyến tính của các cột của A với hệ số là các phần tử của x."
      },
      {
        "type": "formula",
        "text": "(Ax)ᵢ = aᵢ₁x₁ + ⋯ + aᵢₙxₙ;   Ax = x₁a₁ + ⋯ + xₙaₙ, với aⱼ là cột j."
      },
      {
        "type": "paragraph",
        "text": "Tích AB của ma trận A cỡ m × n với ma trận B cỡ n × p là ma trận C cỡ m × p. Phần tử cᵢⱼ bằng tích vô hướng của hàng i của A với cột j của B. Nhìn theo cột, cột j của C bằng A nhân cột j của B."
      },
      {
        "type": "formula",
        "text": "cᵢⱼ = aᵢ₁b₁ⱼ + ⋯ + aᵢₙbₙⱼ."
      },
      {
        "type": "paragraph",
        "text": "Phép nhân ma trận nói chung không giao hoán. Từ AB = O không suy ra A = O hoặc B = O."
      },
      {
        "type": "formula",
        "text": "A + B = B + A;   A + O = A;   A + (−A) = O;   (A + B) + C = A + (B + C)."
      },
      {
        "type": "formula",
        "text": "k(A + B) = kA + kB;   (k + l)A = kA + lA;   (kl)A = k(lA)."
      },
      {
        "type": "formula",
        "text": "IA = AI = A;   AO = OA = O;   (AB)C = A(BC);   (A + B)C = AC + BC;   A(B + C) = AB + AC."
      },
      {
        "type": "paragraph",
        "text": "Lũy thừa của một ma trận vuông A: Aᵏ là tích của k thừa số A, còn A⁰ = I."
      },
      {
        "type": "paragraph",
        "text": "Phép nhân Hadamard áp dụng cho hai ma trận cùng cỡ và nhân các phần tử cùng vị trí. Phép toán này giao hoán, kết hợp và phân phối đối với phép cộng."
      },
      {
        "type": "formula",
        "text": "A ⊙ B = [aᵢⱼbᵢⱼ],   A ⊙ B = B ⊙ A."
      },
      {
        "type": "subsection",
        "text": "5. Ma trận chuyển vị, ma trận chuyển vị liên hợp"
      },
      {
        "type": "paragraph",
        "text": "Ma trận chuyển vị Aᵀ thu được bằng cách chuyển hàng thành cột. Ma trận chuyển vị liên hợp Aᴴ thu được bằng cách chuyển vị và lấy liên hợp phức của mỗi phần tử."
      },
      {
        "type": "formula",
        "text": "(Aᵀ)ᵀ = A;   (A + B)ᵀ = Aᵀ + Bᵀ;   (kA)ᵀ = kAᵀ;   (AB)ᵀ = BᵀAᵀ."
      },
      {
        "type": "paragraph",
        "text": "Với ma trận thực, Aᴴ và Aᵀ trùng nhau. Thứ tự thừa số đảo khi chuyển vị của một tích."
      },
      {
        "type": "subsection",
        "text": "6. Ma trận bậc thang và trụ"
      },
      {
        "type": "paragraph",
        "text": "Phần tử khác 0 đầu tiên của một hàng khác 0 là trụ của hàng đó. Mọi hàng bằng 0 nằm ở dưới mọi hàng khác 0. Trụ của hàng dưới nằm về phía phải trụ của hàng trên. Các phần tử ở dưới trụ bằng 0."
      }
    ]
  },
  {
    "id": "course-2",
    "title": "Hệ phương trình tuyến tính và ma trận nghịch đảo",
    "description": "Ma trận mở rộng, khử Gauss và tìm ma trận nghịch đảo.",
    "aliases": [
      "gauss"
    ],
    "questions": [
      [
        "Giải hệ hai ẩn",
        "Giải x+y=5, x−y=1.",
        "Cộng hai phương trình cho 2x=6, nên x=3, y=2.",
        {
          "prompt": "Nghiệm (x,y) của hệ là gì?",
          "choices": ["(2,3)", "(6,4)", "(3,2)"],
          "answer": 2
        }
      ],
      [
        "Ma trận mở rộng",
        "Lập ma trận mở rộng của x−2y=4, 3x+y=0.",
        "Hai cột đầu là hệ số, cột cuối là vế phải: [[1,−2,4],[3,1,0]].",
        {
          "prompt": "Ma trận mở rộng nào biểu diễn hệ?",
          "choices": ["[[1,3,4],[−2,1,0]]", "[[1,−2,4],[3,1,0]]", "[[1,−2,0],[3,1,4]]"],
          "answer": 1
        }
      ],
      [
        "Nghịch đảo ma trận chéo",
        "Tìm nghịch đảo của diag(2,−4,1).",
        "Đảo từng phần tử chéo: diag(1/2,−1/4,1).",
        {
          "prompt": "Nghịch đảo của ma trận chéo là gì?",
          "choices": ["diag(1/2,−1/4,1)", "diag(1/2,1/4,1)", "diag(−2,4,−1)"],
          "answer": 0
        }
      ],
      [
        "Khử Gauss ba ẩn",
        "Giải x+y+z=6, 2x+y+z=7, x+2y+z=8.",
        "Lấy dòng 2 và 3 trừ dòng 1, được x=1, y=2; thế vào dòng 1 được z=3.",
        {
          "prompt": "Nghiệm (x,y,z) là gì?",
          "choices": ["(2,1,3)", "(1,2,3)", "(1,2,4)"],
          "answer": 1
        }
      ],
      [
        "Tìm nghịch đảo bằng Gauss–Jordan",
        "Tìm nghịch đảo của A=[[2,1],[5,3]] bằng cách biến đổi [A│I].",
        "Lần lượt biến đổi R₂←R₂−(5/2)R₁, R₂←2R₂, R₁←(R₁−R₂)/2. Vế trái thành I, vế phải là [[3,−1],[−5,2]].",
        {
          "prompt": "Ma trận A⁻¹ bằng gì?",
          "choices": ["[[3,5],[1,2]]", "[[2,−1],[−5,3]]", "[[3,−1],[−5,2]]"],
          "answer": 2
        }
      ],
      [
        "Phương trình ma trận",
        "Cho A=[[1,2],[0,1]] và B=[[3,1],[2,4]]. Tìm X thỏa XA=B.",
        "Nhân bên phải với A⁻¹=[[1,−2],[0,1]]. X=BA⁻¹=[[3,−5],[2,0]].",
        {
          "prompt": "Ma trận X nào thỏa XA=B?",
          "choices": ["[[-1,−7],[2,4]]", "[[3,7],[2,8]]", "[[3,−5],[2,0]]"],
          "answer": 2
        }
      ],
      [
        "Tham số làm đổi tập nghiệm",
        "Xét x+y=2, 2x+ty=4. Tìm t để hệ có duy nhất một nghiệm hoặc vô số nghiệm.",
        "Khử hàng 2 được (t−2)y=0. Nếu t≠2, nghiệm (2,0); nếu t=2, hai phương trình tương đương nên vô số nghiệm. Không chia cho t−2 trước khi xét t=2.",
        {
          "prompt": "Số nghiệm thay đổi theo t như thế nào?",
          "choices": ["t=2 cho vô số nghiệm; t≠2 cho hệ vô nghiệm.", "t=2 cho vô số nghiệm; t≠2 cho nghiệm duy nhất.", "Mọi t đều cho một nghiệm duy nhất."],
          "answer": 1
        }
      ],
      [
        "Cẩn thận với ma trận suy biến",
        "A=[[1,2],[2,4]], b=(1,2)ᵀ. Không có A⁻¹, vậy Ax=b vô nghiệm hay vô số nghiệm? Tìm nghiệm.",
        "Hàng 2 là hai lần hàng 1 cả ở vế trái lẫn phải. Nghiệm (1−2t,t), t tùy ý.",
        {
          "prompt": "Tập nghiệm của Ax=b là gì?",
          "choices": ["{(1−2t,t) : t∈ℝ}", "{(1+2t,t) : t∈ℝ}", "Tập rỗng."],
          "answer": 0
        }
      ],
      [
        "Pha dung dịch",
        "Trộn dung dịch nồng độ 20% và 50% để được 10 lít dung dịch 32%. Tìm thể tích mỗi loại.",
        "x+y=10, 0,2x+0,5y=3,2. Thế x=10−y được y=4, x=6 lít.",
        {
          "prompt": "Thể tích dung dịch 20% và 50%, theo thứ tự, là bao nhiêu?",
          "choices": ["4 lít và 6 lít", "6 lít và 4 lít", "5 lít và 5 lít"],
          "answer": 1
        }
      ],
      [
        "Số vé đã bán",
        "Một rạp bán 120 vé. Vé thường 40 nghìn, vé ưu đãi 25 nghìn, tổng 3,9 triệu. Tìm số vé từng loại.",
        "x+y=120 và 40x+25y=3900. Trừ 25 lần phương trình đầu khỏi phương trình sau: 15x=900, nên x=y=60.",
        {
          "prompt": "Có bao nhiêu vé thường và vé ưu đãi?",
          "choices": ["60 vé thường và 60 vé ưu đãi", "50 vé thường và 70 vé ưu đãi", "70 vé thường và 50 vé ưu đãi"],
          "answer": 0
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Hệ phương trình tuyến tính"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa và các biểu diễn"
      },
      {
        "type": "paragraph",
        "text": "Hệ phương trình tuyến tính m phương trình, n ẩn có thể biểu diễn dạng hàng, dạng cột hoặc dạng phương trình ma trận. Các aᵢⱼ là hệ số, bᵢ là các hằng số và xⱼ là các ẩn."
      },
      {
        "type": "formula",
        "text": "Dạng hàng: aᵢ₁x₁ + aᵢ₂x₂ + ⋯ + aᵢₙxₙ = bᵢ, với i = 1, …, m."
      },
      {
        "type": "formula",
        "text": "Dạng cột: x₁a₁ + ⋯ + xₙaₙ = b. Dạng ma trận: Ax = b."
      },
      {
        "type": "paragraph",
        "text": "A là ma trận hệ số, b là véc tơ cột tự do, và [A | b] là ma trận mở rộng."
      },
      {
        "type": "subsection",
        "text": "2. Hệ dạng tam giác và dạng bậc thang"
      },
      {
        "type": "paragraph",
        "text": "Đối với hệ dạng tam giác trên có các hệ số trên đường chéo khác 0, tìm ẩn từ phương trình cuối rồi thế ngược lên trên. Hệ có dạng bậc thang khi ma trận mở rộng có dạng bậc thang."
      },
      {
        "type": "paragraph",
        "text": "Biến ứng với cột trụ của ma trận hệ số là biến trụ. Các biến còn lại là biến tự do. Chuyển hạng chứa biến tự do sang vế phải và dùng phép thế ngược để biểu diễn biến trụ."
      },
      {
        "type": "subsection",
        "text": "3. Phương pháp khử Gauss"
      },
      {
        "type": "paragraph",
        "text": "Dùng ba phép biến đổi tương đương: đổi chỗ hai phương trình, nhân một phương trình với số khác 0, hoặc cộng vào một phương trình một bội của phương trình khác. Thực hiện trên các hàng của ma trận mở rộng."
      },
      {
        "type": "paragraph",
        "text": "Nếu gặp hàng [0 … 0 | b] với b khác 0 thì hệ vô nghiệm. Nếu không, giải bằng thế ngược. Khi tồn tại biến tự do, có vô số nghiệm; khi mọi ẩn đều là biến trụ, nghiệm duy nhất."
      },
      {
        "type": "formula",
        "text": "Ví dụ mô hình: y = x + 1,   y = mx + b. Sau khi khử y: (m − 1)x = 1 − b."
      },
      {
        "type": "model"
      },
      {
        "type": "paragraph",
        "text": "Với m = 1, hai vế trái trở thành giống nhau. Nếu b = 1, hai phương trình trùng nhau. Nếu b khác 1, chúng mâu thuẫn."
      },
      {
        "type": "section",
        "text": "II. Ma trận nghịch đảo"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa và tính chất"
      },
      {
        "type": "paragraph",
        "text": "Ma trận vuông A được gọi là ma trận khả nghịch nếu tồn tại ma trận B sao cho AB = BA = I. B là duy nhất và được ký hiệu A⁻¹."
      },
      {
        "type": "formula",
        "text": "Nếu A = [[a,b],[c,d]], A khả nghịch khi ad − bc ≠ 0 và A⁻¹ = [[d,−b],[−c,a]] / (ad − bc)."
      },
      {
        "type": "formula",
        "text": "(kA)⁻¹ = A⁻¹/k nếu k ≠ 0;   (AB)⁻¹ = B⁻¹A⁻¹;   (Aᵀ)⁻¹ = (A⁻¹)ᵀ."
      },
      {
        "type": "formula",
        "text": "Ax = b ⇒ x = A⁻¹b. AX = B ⇒ X = A⁻¹B. XA = B ⇒ X = BA⁻¹."
      },
      {
        "type": "formula",
        "text": "AXB = C ⇒ X = A⁻¹CB⁻¹ khi A, B đều khả nghịch."
      },
      {
        "type": "subsection",
        "text": "2. Phương pháp Gauss–Jordan tìm ma trận nghịch đảo"
      },
      {
        "type": "paragraph",
        "text": "Ghép ma trận đơn vị cùng cấp với A để tạo [A | I]. Biến đổi sơ cấp trên toàn bộ các hàng để đưa vế trái về I. Khi đó vế phải là A⁻¹."
      },
      {
        "type": "formula",
        "text": "[A | I] → [I | A⁻¹]."
      },
      {
        "type": "paragraph",
        "text": "Nếu vế trái không đạt đủ n trụ thì A không khả nghịch."
      }
    ]
  },
  {
    "id": "course-3",
    "title": "Định thức",
    "description": "Tính định thức, các tính chất và khai triển Laplace.",
    "aliases": [
      "det"
    ],
    "questions": [
      [
        "Định thức cấp hai",
        "Tính det([[3,2],[4,5]]).",
        "3·5−2·4=7.",
        {
          "prompt": "Định thức bằng bao nhiêu?",
          "choices": ["23", "−7", "7"],
          "answer": 2
        }
      ],
      [
        "Ma trận tam giác",
        "Tính định thức của [[2,1,3],[0,−4,2],[0,0,5]].",
        "Tích đường chéo: 2·(−4)·5=−40.",
        {
          "prompt": "Định thức bằng bao nhiêu?",
          "choices": ["40", "−1", "−40"],
          "answer": 2
        }
      ],
      [
        "Đổi hai hàng",
        "A có định thức 6. Đổi chỗ hàng 1 và hàng 3 một lần, thu được B. Tính det B.",
        "Một lần đổi hai hàng làm đổi dấu. det B=−6.",
        {
          "prompt": "Giá trị det B là gì?",
          "choices": ["−6", "6", "0"],
          "answer": 0
        }
      ],
      [
        "Khai triển Laplace",
        "Tính det([[2,0,1],[0,3,0],[4,1,5]]) theo hàng 2.",
        "Chỉ còn phần tử a₂₂: 3(2·5−1·4)=18.",
        {
          "prompt": "Khai triển theo hàng 2 cho kết quả nào?",
          "choices": ["−18", "18", "30"],
          "answer": 1
        }
      ],
      [
        "Khử Gauss giữ định thức",
        "Tính det([[1,2,1],[2,5,4],[3,8,7]]) bằng phép cộng hàng.",
        "R₂←R₂−2R₁, R₃←R₃−3R₁, sau đó R₃←R₃−2R₂. Hàng cuối bằng 0 nên định thức bằng 0.",
        {
          "prompt": "Định thức của ma trận là gì?",
          "choices": ["0", "2", "4"],
          "answer": 0
        }
      ],
      [
        "Tham số và khả nghịch",
        "Tìm mọi m để [[m,2],[2,m]] khả nghịch.",
        "Định thức là m²−4. Khả nghịch khi m≠2 và m≠−2.",
        {
          "prompt": "Tập giá trị m khiến ma trận khả nghịch là gì?",
          "choices": ["m∈{−2,2}", "m∈ℝ\\{0}", "m∈ℝ\\{−2,2}"],
          "answer": 2
        }
      ],
      [
        "Nhân ma trận với số",
        "A cấp 3 có det A=−2. Tính det(−2A) và giải thích vì sao không bằng −2 det A.",
        "Mỗi hàng nhân với −2, do đó det(−2A)=(−2)³(−2)=16.",
        {
          "prompt": "Tính det(−2A).",
          "choices": ["4", "16", "−16"],
          "answer": 1
        }
      ],
      [
        "Hai ma trận đều suy biến",
        "Cho A=diag(1,0), B=diag(0,1). Tính det(A+B) và so với det A+det B.",
        "A+B=I nên định thức bằng 1, còn det A+det B=0. Định thức không tuyến tính theo tất cả các hàng đồng thời.",
        {
          "prompt": "So sánh det(A+B) và det A+det B.",
          "choices": ["Cả hai biểu thức bằng 0.", "det(A+B)=1, det A+det B=0.", "Cả hai biểu thức bằng 1."],
          "answer": 1
        }
      ],
      [
        "Diện tích sau biến đổi",
        "Một ô bản đồ có diện tích 20 m². Sau phép biến đổi tuyến tính A=[[2,1],[0,3]], diện tích và hướng thay đổi thế nào?",
        "det A=6, diện tích mới bằng 120 m². Dấu dương giữ định hướng.",
        {
          "prompt": "Diện tích và định hướng sau biến đổi là gì?",
          "choices": ["120 m²; đảo định hướng.", "26 m²; giữ định hướng.", "120 m²; giữ định hướng."],
          "answer": 2
        }
      ],
      [
        "Thể tích kiện hàng",
        "Khối hộp có các cạnh vectơ u=(2,0,0), v=(1,3,0), w=(0,1,−4), đơn vị mét. Tính thể tích.",
        "Ma trận lấy ba vectơ làm cột là tam giác, det=−24. Thể tích là trị tuyệt đối 24 m³.",
        {
          "prompt": "Thể tích khối hộp bằng bao nhiêu?",
          "choices": ["24 m³", "−24 m³", "18 m³"],
          "answer": 0
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Định thức và các tính chất"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Cho A = [aᵢⱼ] là ma trận vuông cấp n. Định thức cấp n của A là một số, ký hiệu det A hoặc |A|. Với A = [a₁₁], det A = a₁₁."
      },
      {
        "type": "formula",
        "text": "Nếu A = [[a,b],[c,d]], det A = ad − bc."
      },
      {
        "type": "paragraph",
        "text": "Với ma trận cấp 3, quy tắc Sarrus lấy tổng ba tích theo đường chéo xuôi trừ tổng ba tích theo đường chéo ngược."
      },
      {
        "type": "formula",
        "text": "det A = a₁₁a₂₂a₃₃ + a₁₂a₂₃a₃₁ + a₁₃a₂₁a₃₂ − a₁₃a₂₂a₃₁ − a₁₂a₂₁a₃₃ − a₁₁a₂₃a₃₂."
      },
      {
        "type": "subsection",
        "text": "2. Định thức cấp n"
      },
      {
        "type": "paragraph",
        "text": "Ma trận con Mᵢⱼ thu được khi bỏ hàng i và cột j của A. Phần phụ đại số cᵢⱼ mang dấu (−1)ⁱ⁺ʲ. Có thể khai triển Laplace theo một hàng bất kỳ hoặc một cột bất kỳ. Nên chọn hàng hoặc cột có nhiều số 0."
      },
      {
        "type": "formula",
        "text": "cᵢⱼ = (−1)ⁱ⁺ʲ det Mᵢⱼ. Theo hàng i: det A = Σⱼ aᵢⱼcᵢⱼ. Theo cột j: det A = Σᵢ aᵢⱼcᵢⱼ."
      },
      {
        "type": "subsection",
        "text": "3. Tính chất của định thức"
      },
      {
        "type": "paragraph",
        "text": "Đổi chỗ hai hàng làm định thức đổi dấu. Định thức tuyến tính theo mỗi hàng nếu giữ cố định các hàng còn lại. Cộng bội của hàng khác vào một hàng không đổi định thức. Hàng 0, hai hàng giống nhau hoặc hai hàng tỉ lệ làm định thức bằng 0."
      },
      {
        "type": "paragraph",
        "text": "Định thức của ma trận tam giác hoặc ma trận đường chéo bằng tích các phần tử trên đường chéo chính. Các tính chất theo hàng cũng áp dụng cho cột."
      },
      {
        "type": "formula",
        "text": "det diag(1, s) = s;   det diag(1, s, 1) = s."
      },
      {
        "type": "model"
      },
      {
        "type": "paragraph",
        "text": "Giá trị tuyệt đối của định thức cho biết hệ số thay đổi diện tích trong 2D hoặc thể tích trong 3D. Nếu s = 0, hình bị ép xuống không gian có chiều thấp hơn."
      },
      {
        "type": "subsection",
        "text": "4. Liên hệ giữa ma trận và định thức"
      },
      {
        "type": "formula",
        "text": "det(Aᵀ) = det A;   det(kA) = kⁿdet A;   det(AB) = det A·det B."
      },
      {
        "type": "paragraph",
        "text": "A khả nghịch khi và chỉ khi det A ≠ 0. Khi A khả nghịch, det(A⁻¹) = 1/det A."
      },
      {
        "type": "section",
        "text": "II. Ứng dụng của định thức"
      },
      {
        "type": "subsection",
        "text": "1. Quy tắc Cramer"
      },
      {
        "type": "paragraph",
        "text": "Nếu det A ≠ 0, hệ vuông Ax = b có duy nhất một nghiệm. Gọi Aⱼ là ma trận thu được bằng cách thay cột j của A bằng b."
      },
      {
        "type": "formula",
        "text": "xⱼ = det Aⱼ / det A."
      },
      {
        "type": "subsection",
        "text": "2. Tìm ma trận nghịch đảo"
      },
      {
        "type": "paragraph",
        "text": "Nếu det A ≠ 0 thì A⁻¹ bằng ma trận chuyển vị của ma trận các phần phụ đại số, chia cho det A."
      },
      {
        "type": "formula",
        "text": "A⁻¹ = adj(A) / det A,   adj(A) = [cᵢⱼ]ᵀ."
      }
    ]
  },
  {
    "id": "course-4",
    "title": "Không gian vectơ và không gian con",
    "description": "Các tiên đề, không gian con và tổ hợp tuyến tính.",
    "aliases": [],
    "questions": [
      [
        "Vectơ không thuộc tập",
        "Tập W={(x,y,z): x+y=z} chứa (0,0,0) không?",
        "Có vì 0+0=0.",
        {
          "prompt": "Tọa độ (0,0,0) có thỏa ràng buộc không?",
          "choices": ["Có, vì 0+0=0.", "Không, vì x+y phải dương.", "Không, vì z phải khác 0."],
          "answer": 0
        }
      ],
      [
        "Kiểm tra tính đóng",
        "Với W={(x,y): y=2x}, chứng minh u+v∈W nếu u,v∈W.",
        "u=(a,2a), v=(b,2b). Tổng là (a+b,2(a+b))∈W.",
        {
          "prompt": "Với u=(a,2a), v=(b,2b), tổng nào chứng tỏ tính đóng?",
          "choices": ["(a+b,2(a−b))", "(a+b,2(a+b))", "(a+b,a+b)"],
          "answer": 1
        }
      ],
      [
        "Tập qua gốc?",
        "Tập y=3x+1 có là không gian con của ℝ²?",
        "Không, vì (0,0) không thỏa phương trình.",
        {
          "prompt": "Kết luận nào đúng về tập y=3x+1?",
          "choices": ["Là không gian con vì phương trình bậc nhất.", "Là không gian con vì chứa (0,1).", "Không là không gian con vì thiếu vectơ 0."],
          "answer": 2
        }
      ],
      [
        "Viết dưới dạng không gian sinh",
        "Cho W={(x,y,z): x−2y+z=0}. Viết W thành span của hai vectơ.",
        "Đặt y=s,z=t thì x=2s−t. W=span{(2,1,0),(−1,0,1)}.",
        {
          "prompt": "Chọn một cặp vectơ sinh của W.",
          "choices": ["(2,1,0) và (−1,0,1)", "(−2,1,0) và (−1,0,1)", "(2,1,0) và (1,0,1)"],
          "answer": 0
        }
      ],
      [
        "Giao của hai không gian con",
        "Trong ℝ³, tìm W∩U với W: x+y=0 và U: y+z=0.",
        "y=−x, z=x. Giao là span{(1,−1,1)}.",
        {
          "prompt": "Giao W∩U là không gian sinh của vectơ nào?",
          "choices": ["(1,1,−1)", "(1,−1,−1)", "(1,−1,1)"],
          "answer": 2
        }
      ],
      [
        "Không gian đa thức",
        "Xét các đa thức bậc ≤2 thỏa p(1)=0. Chứng minh là không gian con của P₂ và tìm hệ sinh.",
        "g(1)=0 được giữ dưới mọi tổ hợp tuyến tính. p(x)=(x−1)(a+bx), nên hệ sinh {x−1,x(x−1)}.",
        {
          "prompt": "Cặp đa thức nào sinh ra toàn bộ tập p(1)=0 trong P₂?",
          "choices": ["{x−1,x(x−1)}", "{1,x−1}", "{x,x²}"],
          "answer": 0
        }
      ],
      [
        "Hợp chứa vectơ 0 vẫn có thể sai",
        "U là trục x, V là trục y trong ℝ². U∪V có là không gian con?",
        "Không. Hai vectơ (1,0) và (0,1) nằm trong hợp, nhưng tổng (1,1) không nằm trong hợp.",
        {
          "prompt": "Vì sao U∪V không là không gian con?",
          "choices": ["Hợp hai trục thiếu vectơ 0.", "(1,0) và (0,1) thuộc hợp nhưng (1,1) không thuộc hợp.", "(1,1) thuộc hợp nhưng (1,0) không thuộc hợp."],
          "answer": 1
        }
      ],
      [
        "Phân biệt bậc đúng và bậc tối đa",
        "Tập gồm đa thức bậc đúng 2 và đa thức 0 có là không gian con của P₂?",
        "Không. x²+x và −x² cùng thuộc tập nhưng tổng x có bậc 1.",
        {
          "prompt": "Chọn ví dụ làm mất tính đóng với phép cộng.",
          "choices": ["(x²+x)+x²=2x²+x", "(x²+x)+(−x²)=x", "x²+(−x²)=0"],
          "answer": 1
        }
      ],
      [
        "Ràng buộc bộ cân bằng",
        "Bộ điều khiển có ba mức hiệu chỉnh x,y,z và cần x+y+z=0. Viết mọi hiệu chỉnh hợp lệ thành tổ hợp hai mẫu độc lập.",
        "Chọn (1,0,−1) và (0,1,−1). Mọi hiệu chỉnh là x(1,0,−1)+y(0,1,−1).",
        {
          "prompt": "Chọn hai mẫu độc lập sinh các hiệu chỉnh hợp lệ.",
          "choices": ["(1,0,−1) và (0,1,−1)", "(1,0,1) và (0,1,1)", "(1,0,−1) và (2,0,−2)"],
          "answer": 0
        }
      ],
      [
        "Điều chỉnh quanh mức cơ sở",
        "Dòng điện trên ba kênh phải có tổng 6 A. Giải thích vì sao các mức dòng không tạo không gian con nhưng các độ thay đổi giữ tổng lại có.",
        "Tập x+y+z=6 không chứa gốc. Hiệu của hai cấu hình thỏa phương trình thuần nhất Δx+Δy+Δz=0, một không gian con.",
        {
          "prompt": "Độ thay đổi hợp lệ thỏa điều kiện nào?",
          "choices": ["Δx+Δy+Δz=6", "Δx=Δy=Δz", "Δx+Δy+Δz=0"],
          "answer": 2
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Không gian véc tơ"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Cho tập V khác rỗng. Trên V trang bị phép cộng hai phần tử và phép nhân một phần tử với số thực. V cùng hai phép toán được gọi là không gian véc tơ nếu thỏa mãn tám tính chất sau với mọi u,v,w ∈ V và mọi a,b ∈ ℝ."
      },
      {
        "type": "formula",
        "text": "u + v = v + u;   (u + v) + w = u + (v + w)."
      },
      {
        "type": "formula",
        "text": "Tồn tại 0 sao cho u + 0 = u;   tồn tại −u sao cho u + (−u) = 0."
      },
      {
        "type": "formula",
        "text": "a(u + v) = au + av;   (a + b)u = au + bu;   (ab)u = a(bu);   1u = u."
      },
      {
        "type": "subsection",
        "text": "2. Ví dụ"
      },
      {
        "type": "paragraph",
        "text": "ℝ³ và ℝⁿ với các phép toán thông thường là không gian véc tơ. Tập Pₙ[x] gồm các đa thức có bậc không vượt quá n với hệ số thực, cùng phép cộng đa thức và nhân vô hướng, là không gian véc tơ. M(m × n,ℝ) với các phép toán ma trận thông thường cũng là không gian véc tơ."
      },
      {
        "type": "section",
        "text": "II. Không gian con"
      },
      {
        "type": "paragraph",
        "text": "Cho W là tập con của không gian véc tơ V. W là không gian con của V nếu W chứa véc tơ 0, đóng đối với phép cộng và đóng đối với phép nhân một số thực."
      },
      {
        "type": "formula",
        "text": "0 ∈ W;   u,v ∈ W ⇒ u + v ∈ W;   k ∈ ℝ, u ∈ W ⇒ ku ∈ W."
      },
      {
        "type": "paragraph",
        "text": "Xét W = {(x,y,z) ∈ ℝ³ | x + y = m}. Véc tơ 0 thuộc W khi và chỉ khi m = 0. Với m = 0, tổng và bội của các phần tử vẫn thỏa mãn phương trình thuần nhất nên W là không gian con."
      },
      {
        "type": "formula",
        "text": "Trong mô hình: Wₕ = {(x,y,z) ∈ ℝ³ | y − x = h}. Wₕ là không gian con khi và chỉ khi h = 0."
      },
      {
        "type": "model"
      },
      {
        "type": "paragraph",
        "text": "Tập tất cả các tổ hợp tuyến tính của v₁, …, vₖ là một không gian con, gọi là không gian sinh bởi các véc tơ đó."
      },
      {
        "type": "formula",
        "text": "span(v₁, …, vₖ) = {a₁v₁ + ⋯ + aₖvₖ | a₁, …, aₖ ∈ ℝ}."
      },
      {
        "type": "section",
        "text": "III. Bốn không gian con của ma trận"
      },
      {
        "type": "subsection",
        "text": "1. Không gian cột và không gian nghiệm"
      },
      {
        "type": "paragraph",
        "text": "Không gian cột C(A) gồm mọi tổ hợp tuyến tính của các cột của A. Với A cỡ m × n, C(A) là không gian con của ℝᵐ. Không gian nghiệm N(A) gồm mọi nghiệm của hệ Ax = 0, là không gian con của ℝⁿ."
      },
      {
        "type": "formula",
        "text": "C(A) = {Ax | x ∈ ℝⁿ};   N(A) = {x ∈ ℝⁿ | Ax = 0}."
      },
      {
        "type": "subsection",
        "text": "2. Không gian hàng và không gian nghiệm trái"
      },
      {
        "type": "paragraph",
        "text": "Không gian hàng là không gian cột của Aᵀ. Không gian nghiệm trái là tập nghiệm của Aᵀy = 0."
      },
      {
        "type": "formula",
        "text": "C(Aᵀ) ⊆ ℝⁿ;   N(Aᵀ) = {y ∈ ℝᵐ | Aᵀy = 0} ⊆ ℝᵐ."
      }
    ]
  },
  {
    "id": "course-5",
    "title": "Hạng của ma trận và nghiệm đầy đủ của hệ phương trình tuyến tính",
    "description": "Phần tử trụ, hạng, nghiệm riêng và nghiệm hệ thuần nhất.",
    "aliases": [],
    "questions": [
      [
        "Đếm phần tử trụ",
        "Tìm hạng của [[1,2,0],[0,0,1],[0,0,0]].",
        "Dạng bậc thang có hai trụ nên hạng bằng 2.",
        {
          "prompt": "Ma trận có hạng bằng bao nhiêu?",
          "choices": ["2", "1", "3"],
          "answer": 0
        }
      ],
      [
        "Hệ thuần nhất có nghiệm gì luôn đúng?",
        "Cho bất kỳ A kích thước 3×4. Ax=0 luôn có nghiệm nào?",
        "Luôn có x=(0,0,0,0)ᵀ.",
        {
          "prompt": "Chọn một nghiệm luôn tồn tại của Ax=0.",
          "choices": ["(1,1,1,1)ᵀ", "(0,0,0,1)ᵀ", "(0,0,0,0)ᵀ"],
          "answer": 2
        }
      ],
      [
        "Hai hạng có bằng nhau?",
        "Nếu r(A)=2 và r([A│b])=3, hệ Ax=b có nghiệm không?",
        "Không. Hệ có nghiệm khi và chỉ khi hai hạng bằng nhau.",
        {
          "prompt": "Hai hạng đã cho dẫn đến kết luận nào?",
          "choices": ["Hệ có nghiệm duy nhất.", "Hệ vô nghiệm.", "Hệ có vô số nghiệm."],
          "answer": 1
        }
      ],
      [
        "Tìm hạng bằng khử Gauss",
        "Tìm hạng A=[[1,2,3],[2,4,6],[1,1,2]].",
        "R₂←R₂−2R₁ cho hàng 0. R₃←R₃−R₁ cho (0,−1,−1). Còn hai hàng độc lập, hạng bằng 2.",
        {
          "prompt": "Hạng của A bằng bao nhiêu?",
          "choices": ["2", "1", "3"],
          "answer": 0
        }
      ],
      [
        "Viết nghiệm đầy đủ",
        "Giải x+y+z=4, x−y+z=2. Viết dưới dạng nghiệm riêng cộng nghiệm thuần nhất.",
        "Trừ hai phương trình cho y=1, x+z=3. Nghiệm (3,1,0)+t(−1,0,1).",
        {
          "prompt": "Chọn dạng nghiệm đầy đủ với t∈ℝ.",
          "choices": ["(3,1,0)+t(1,0,1)", "(3,1,0)+t(−1,0,1)", "(2,1,0)+t(−1,0,1)"],
          "answer": 1
        }
      ],
      [
        "Đếm biến tự do",
        "A có 4 hàng, 7 cột, hạng 3. Giả sử Ax=b tương thích. Có bao nhiêu biến tự do? Tập nghiệm có số chiều bao nhiêu?",
        "Có 7−3=4 biến tự do. Tập nghiệm là một không gian affine chiều 4.",
        {
          "prompt": "Số biến tự do và số chiều tập nghiệm là bao nhiêu?",
          "choices": ["3 biến tự do; chiều 3.", "1 biến tự do; chiều 1.", "4 biến tự do; chiều 4."],
          "answer": 2
        }
      ],
      [
        "Hạng theo tham số",
        "Hệ có ma trận mở rộng [[1,1,2],[2,t,5]]. Phân loại theo t.",
        "Khử R₂←R₂−2R₁, được [0,t−2│1]. t=2 thì vô nghiệm; t≠2 thì hệ có nghiệm duy nhất.",
        {
          "prompt": "Hệ có nghiệm khi nào?",
          "choices": ["t=2 cho vô số nghiệm; t≠2 vô nghiệm.", "Mọi t đều cho nghiệm duy nhất.", "t≠2 cho nghiệm duy nhất; t=2 vô nghiệm."],
          "answer": 2
        }
      ],
      [
        "Phân biệt số phương trình với hạng",
        "Hệ có 5 phương trình, 3 ẩn và r(A)=2. Có thể có nghiệm duy nhất không?",
        "Không. Nếu tương thích thì có một biến tự do; nếu r([A│b])>2 thì vô nghiệm.",
        {
          "prompt": "Nếu hệ tương thích, tập nghiệm có bao nhiêu biến tự do?",
          "choices": ["0", "1", "3"],
          "answer": 1
        }
      ],
      [
        "Cảm biến dư thừa",
        "Hai cảm biến ghi x+y=10 và 2x+2y=22. Dữ liệu có thể khớp chính xác cùng một trạng thái không?",
        "Không. Hàng hệ số thứ hai là hai lần hàng đầu nên giá trị phải là 20, không phải 22. r(A)=1, r([A│b])=2.",
        {
          "prompt": "Dữ liệu của hai cảm biến có tương thích không?",
          "choices": ["Không, phương trình thứ hai đòi tổng bằng 11.", "Có, hai phương trình cùng đòi tổng bằng 10.", "Có, với (x,y)=(5,6)."],
          "answer": 0
        }
      ],
      [
        "Dòng chảy phân nhánh",
        "Mạng phân nhánh có q₁+q₂+q₃=30, q₁+q₂=18 lít/phút. Tìm toàn bộ cấu hình không âm.",
        "q₃=12, q₁=t, q₂=18−t, 0≤t≤18. Hệ có một biến tự do và ràng buộc không âm giới hạn t.",
        {
          "prompt": "Chọn toàn bộ cấu hình không âm.",
          "choices": ["(t,18−t,12), t∈ℝ", "(t,18−t,12), 0≤t≤18", "(t,30−t,0), 0≤t≤30"],
          "answer": 1
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Hạng của ma trận"
      },
      {
        "type": "subsection",
        "text": "1. Khái niệm"
      },
      {
        "type": "paragraph",
        "text": "Dùng các phép biến đổi hàng đưa A về dạng ma trận bậc thang U. Số các trụ của U được gọi là hạng của ma trận A, ký hiệu r(A)."
      },
      {
        "type": "formula",
        "text": "r(A) ≤ min(m,n). Nếu A vuông cấp n và det A ≠ 0, thì r(A) = n."
      },
      {
        "type": "formula",
        "text": "Trong mô hình: A = diag(1, t, 1),   r(A) = 3 khi t ≠ 0;   r(A) = 2 khi t = 0."
      },
      {
        "type": "model"
      },
      {
        "type": "subsection",
        "text": "2. Liên hệ giữa hạng và số nghiệm của hệ"
      },
      {
        "type": "paragraph",
        "text": "Hệ Ax = b vô nghiệm nếu r(A) < r([A | b]). Hệ có nghiệm khi hai hạng bằng nhau. Ký hiệu hạng chung là r và số ẩn là n."
      },
      {
        "type": "formula",
        "text": "Nếu r = n thì nghiệm duy nhất. Nếu r < n thì vô số nghiệm, với n − r biến tự do."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ biện luận theo a,b,c: x₁ + 2x₂ − x₃ = a; 2x₁ + 5x₂ + 2x₃ = b; 3x₁ + 7x₂ + x₃ = c. Khử theo hàng đầu rồi tiếp tục giữa hai hàng sau thu được hàng [0 0 0 | c − b − a]."
      },
      {
        "type": "paragraph",
        "text": "Hệ có vô số nghiệm nếu c − b − a = 0. Nếu c − b − a ≠ 0 thì hệ vô nghiệm."
      },
      {
        "type": "section",
        "text": "II. Nghiệm đặc biệt, nghiệm đầy đủ của Ax = 0"
      },
      {
        "type": "paragraph",
        "text": "Nghiệm đặc biệt được xác định bằng cách gán cho một biến tự do bằng 1, các biến tự do còn lại bằng 0, rồi giải các biến trụ. Số nghiệm đặc biệt bằng số biến tự do."
      },
      {
        "type": "formula",
        "text": "Nếu s₁, …, sₖ là các nghiệm đặc biệt thì nghiệm đầy đủ là x = c₁s₁ + ⋯ + cₖsₖ, cᵢ ∈ ℝ."
      },
      {
        "type": "paragraph",
        "text": "Để tìm các nghiệm đặc biệt, đưa A về dạng bậc thang, xác định biến trụ và biến tự do rồi lần lượt gán từng biến tự do bằng 1."
      },
      {
        "type": "section",
        "text": "III. Nghiệm riêng, nghiệm đầy đủ của Ax = b"
      },
      {
        "type": "paragraph",
        "text": "Một nghiệm cụ thể của hệ Ax = b được gọi là nghiệm riêng, ký hiệu xₚ. Khi hệ có nghiệm, có thể tìm một nghiệm riêng bằng cách cho các biến tự do bằng 0."
      },
      {
        "type": "formula",
        "text": "x = xₚ + xₙ,   Axₚ = b,   Axₙ = 0."
      },
      {
        "type": "paragraph",
        "text": "Từ một nghiệm x của Ax = b, hiệu x − xₚ thuộc N(A). Ngược lại, cộng một véc tơ thuộc N(A) vào xₚ luôn cho một nghiệm của Ax = b."
      }
    ]
  },
  {
    "id": "course-6",
    "title": "Cơ sở và số chiều của một không gian vectơ",
    "description": "Độc lập tuyến tính, hệ sinh, cơ sở, số chiều và tọa độ.",
    "aliases": [
      "plane"
    ],
    "questions": [
      [
        "Hai vectơ độc lập?",
        "Xét tính độc lập của (1,0) và (0,3) trong ℝ².",
        "Tổ hợp a(1,0)+b(0,3)=0 chỉ khi a=b=0, nên độc lập.",
        {
          "prompt": "Hai vectơ có độc lập tuyến tính không?",
          "choices": ["Có; tổ hợp bằng 0 buộc cả hai hệ số bằng 0.", "Không; vectơ thứ hai là 3 lần vectơ thứ nhất.", "Không; cả hai đều thuộc ℝ²."],
          "answer": 0
        }
      ],
      [
        "Số chiều",
        "Không gian span{(1,2),(2,4)} có số chiều bao nhiêu?",
        "Hai vectơ cùng phương và có vectơ khác 0, nên chiều bằng 1.",
        {
          "prompt": "Không gian sinh có số chiều bao nhiêu?",
          "choices": ["2", "0", "1"],
          "answer": 2
        }
      ],
      [
        "Tọa độ chuẩn",
        "Viết (3,−1,2) theo cơ sở chuẩn của ℝ³.",
        "(3,−1,2)=3e₁−e₂+2e₃.",
        {
          "prompt": "Chọn biểu diễn theo cơ sở chuẩn.",
          "choices": ["3e₁+e₂−2e₃", "−e₁+3e₂+2e₃", "3e₁−e₂+2e₃"],
          "answer": 2
        }
      ],
      [
        "Chọn cơ sở từ một hệ sinh",
        "Tìm một cơ sở của span{(1,1,0),(2,2,0),(0,0,1)}.",
        "Vectơ thứ hai là hai lần vectơ thứ nhất. Giữ (1,1,0) và (0,0,1); hai vectơ độc lập.",
        {
          "prompt": "Cặp vectơ nào là một cơ sở của không gian đã cho?",
          "choices": ["(1,1,0) và (0,0,1)", "(1,1,0) và (2,2,0)", "(1,0,0) và (0,0,1)"],
          "answer": 0
        }
      ],
      [
        "Đổi tọa độ theo cơ sở",
        "Viết v=(5,1) theo B=((1,1),(2,−1)).",
        "Giải a+2b=5, a−b=1, được a=7/3 và b=4/3. [v]ᴮ=(7/3,4/3).",
        {
          "prompt": "Tọa độ [v]ᴮ là gì?",
          "choices": ["(4/3,7/3)", "(7/3,4/3)", "(3,1)"],
          "answer": 1
        }
      ],
      [
        "Tìm cơ sở phần giao",
        "Tìm cơ sở và số chiều của tập x+y+z=0, x−y=0 trong ℝ³.",
        "x=y=t và z=−2t. Cơ sở {(1,1,−2)}, chiều bằng 1.",
        {
          "prompt": "Chọn cơ sở và số chiều của phần giao.",
          "choices": ["{(1,1,−2)}, chiều 1", "{(1,−1,0)}, chiều 1", "{(1,1,2)}, chiều 1"],
          "answer": 0
        }
      ],
      [
        "Đủ số lượng chưa đủ",
        "Bộ (1,0,0), (1,1,0), (2,1,0) có là cơ sở của ℝ³?",
        "Không. Vectơ thứ ba bằng tổng hai vectơ trước, nên chỉ sinh mặt phẳng z=0.",
        {
          "prompt": "Bộ ba vectơ có là cơ sở của ℝ³ không?",
          "choices": ["Có; ba vectơ khác nhau trong ℝ³ là đủ.", "Không; cả ba vectơ đều cùng phương.", "Không; vectơ thứ ba là tổng của hai vectơ đầu."],
          "answer": 2
        }
      ],
      [
        "Tách trường hợp đặc biệt",
        "Tìm t để (1,0,1),(0,1,1),(1,1,t) là cơ sở ℝ³.",
        "Sau khi lấy vectơ thứ ba trừ tổng hai vectơ đầu được (0,0,t−2). Là cơ sở khi t≠2.",
        {
          "prompt": "Với t nào bộ ba là một cơ sở?",
          "choices": ["t=2", "t≠2", "t≠0"],
          "answer": 1
        }
      ],
      [
        "Tọa độ theo hai thanh ray",
        "Hai hướng chuẩn hóa theo đơn vị dịch chuyển của giàn máy là (1,1) và (1,−1). Muốn đầu máy dịch (8,2), cần bao nhiêu đơn vị theo mỗi hướng?",
        "a+b=8, a−b=2 nên a=5, b=3.",
        {
          "prompt": "Số đơn vị theo hai hướng đã cho là bao nhiêu?",
          "choices": ["3 và 5", "5 và 3", "8 và 2"],
          "answer": 1
        }
      ],
      [
        "Số kênh tín hiệu tối thiểu",
        "Ba cảm biến cho bộ (s,t,s+t). Có thể lưu bao nhiêu kênh độc lập để khôi phục chính xác mọi dữ liệu? Cho cơ sở.",
        "Hai kênh s,t là đủ. Không gian có cơ sở (1,0,1),(0,1,1), chiều 2.",
        {
          "prompt": "Chọn số kênh tối thiểu và một cơ sở.",
          "choices": ["3 kênh; cơ sở chuẩn của ℝ³", "1 kênh; {(1,1,2)}", "2 kênh; {(1,0,1),(0,1,1)}"],
          "answer": 2
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Độc lập tuyến tính và phụ thuộc tuyến tính"
      },
      {
        "type": "paragraph",
        "text": "Tập {v₁, …, vₖ} độc lập tuyến tính nếu hệ x₁v₁ + ⋯ + xₖvₖ = 0 chỉ có nghiệm tầm thường. Tập là phụ thuộc tuyến tính nếu hệ có nghiệm không tầm thường."
      },
      {
        "type": "formula",
        "text": "Đặt A = [v₁ … vₖ]. Tập độc lập tuyến tính ⇔ Ax = 0 chỉ có nghiệm 0 ⇔ r(A) = k."
      },
      {
        "type": "paragraph",
        "text": "Nếu A vuông thì có thể kiểm tra bằng det A. Nếu số véc tơ vượt quá số tọa độ của mỗi véc tơ, tập phụ thuộc tuyến tính."
      },
      {
        "type": "formula",
        "text": "Trong mô hình: v = (1; s; 0,7s), u = (1; 0; 0); dim span(u,v) = 2 nếu s ≠ 0 và bằng 1 nếu s = 0."
      },
      {
        "type": "model"
      },
      {
        "type": "section",
        "text": "II. Tập sinh"
      },
      {
        "type": "paragraph",
        "text": "Tập {v₁, …, vₖ} là tập sinh của V nếu mọi véc tơ trong V biểu diễn được dưới dạng tổ hợp tuyến tính của các véc tơ trong tập."
      },
      {
        "type": "formula",
        "text": "V = span(v₁, …, vₖ)."
      },
      {
        "type": "paragraph",
        "text": "Các cột của A sinh C(A), các hàng của A sinh C(Aᵀ), và các nghiệm đặc biệt của Ax = 0 sinh N(A)."
      },
      {
        "type": "section",
        "text": "III. Cơ sở, số chiều"
      },
      {
        "type": "paragraph",
        "text": "Một tập véc tơ là cơ sở của V khi vừa độc lập tuyến tính vừa sinh V. Số phần tử của một cơ sở là số chiều của V. Trong ℝⁿ, một tập n véc tơ độc lập tuyến tính là cơ sở."
      },
      {
        "type": "paragraph",
        "text": "Nếu E = (v₁, …, vₙ) là cơ sở, mỗi véc tơ v được biểu diễn duy nhất dưới dạng tổ hợp của các véc tơ cơ sở."
      },
      {
        "type": "formula",
        "text": "v = x₁v₁ + ⋯ + xₙvₙ ⇒ [v]ᴱ = (x₁, …, xₙ)ᵀ."
      },
      {
        "type": "section",
        "text": "IV. Cơ sở và số chiều của bốn không gian con của A"
      },
      {
        "type": "paragraph",
        "text": "Với A cỡ m × n, hạng r, hai không gian cột và hàng của A cùng có chiều r. Chiều của không gian nghiệm là n − r và chiều của không gian nghiệm trái là m − r."
      },
      {
        "type": "formula",
        "text": "dim C(A) = dim C(Aᵀ) = r;   dim N(A) = n − r;   dim N(Aᵀ) = m − r."
      },
      {
        "type": "paragraph",
        "text": "Cơ sở C(A) lấy các cột của ma trận ban đầu ứng với các cột trụ sau khi khử. Cơ sở không gian hàng có thể lấy các hàng khác 0 của dạng bậc thang. Cơ sở N(A) và N(Aᵀ) lấy từ các nghiệm đặc biệt của hệ thuần nhất tương ứng."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ: Cho W sinh bởi (2,−1,4), (4,2,3), (2,7,−6). Lập ma trận lấy ba véc tơ làm ba cột. Khử Gauss cho các trụ ở cột 1 và 2. Cơ sở của W là {(2,−1,4), (4,2,3)} và dim W = 2."
      }
    ]
  },
  {
    "id": "course-7",
    "title": "Giá trị riêng và vectơ riêng",
    "description": "Đa thức đặc trưng và không gian riêng.",
    "aliases": [
      "eigen"
    ],
    "questions": [
      [
        "Đọc trị riêng",
        "Cho A=diag(4,−2). Nêu trị riêng ứng với e₁ và e₂.",
        "Ae₁=4e₁, Ae₂=−2e₂, nên hai trị riêng lần lượt là 4 và −2.",
        {
          "prompt": "Trị riêng ứng với e₁ và e₂ theo thứ tự là gì?",
          "choices": ["4 và −2", "−2 và 4", "4 và 2"],
          "answer": 0
        }
      ],
      [
        "Kiểm tra vectơ riêng",
        "Với A=[[2,1],[0,3]], v=(1,1)ᵀ có là vectơ riêng không?",
        "Av=(3,3)ᵀ=3v, nên có, ứng với λ=3.",
        {
          "prompt": "Chọn kết luận về v.",
          "choices": ["Là vectơ riêng với λ=3.", "Là vectơ riêng với λ=2.", "Không là vectơ riêng."],
          "answer": 0
        }
      ],
      [
        "Đa thức đặc trưng",
        "Tìm det(A−λI) của A=[[2,4],[0,5]].",
        "(2−λ)(5−λ), nên λ=2 hoặc 5.",
        {
          "prompt": "Biểu thức đặc trưng det(A−λI) là gì?",
          "choices": ["(4−λ)(5−λ)", "(2−λ)(5−λ)", "(2−λ)(5−λ)−4"],
          "answer": 1
        }
      ],
      [
        "Tìm không gian riêng",
        "Cho A=[[4,1],[2,3]]. Tìm trị riêng và cơ sở mỗi không gian riêng.",
        "Đa thức λ²−7λ+10 cho λ=5,2. Giải hệ thuần nhất: E₅=span{(1,1)}, E₂=span{(1,−2)}.",
        {
          "prompt": "Chọn cặp không gian riêng đúng.",
          "choices": ["E₅=span{(1,−2)}, E₂=span{(1,1)}", "E₅=span{(1,0)}, E₂=span{(0,1)}", "E₅=span{(1,1)}, E₂=span{(1,−2)}"],
          "answer": 2
        }
      ],
      [
        "Tính A mũ lớn trên vectơ riêng",
        "Biết Av=−2v, v≠0. Tính A⁶v và A⁷v.",
        "Aᵏv=(−2)ᵏv; kết quả lần lượt 64v và −128v.",
        {
          "prompt": "A⁶v và A⁷v lần lượt bằng gì?",
          "choices": ["64v và −128v", "−64v và −128v", "64v và 128v"],
          "answer": 0
        }
      ],
      [
        "Xác định ma trận từ hai cặp riêng",
        "Tìm A với u=(1,1) ứng λ=3, w=(1,−1) ứng λ=1.",
        "e₁=(u+w)/2, e₂=(u−w)/2. Suy ra Ae₁=(2,1), Ae₂=(1,2), tức A=[[2,1],[1,2]].",
        {
          "prompt": "Ma trận A nào thỏa hai cặp riêng?",
          "choices": ["[[1,2],[2,1]]", "[[3,0],[0,1]]", "[[2,1],[1,2]]"],
          "answer": 2
        }
      ],
      [
        "Trị riêng 0 có hợp lệ?",
        "Cho A=[[1,1],[1,1]]. Vectơ (0,0) hoặc (1,−1) có là vectơ riêng ứng với 0?",
        "Vectơ 0 bị loại theo định nghĩa. (1,−1) khác 0 và A(1,−1)=0, nên hợp lệ.",
        {
          "prompt": "Vectơ nào là vectơ riêng ứng với λ=0?",
          "choices": ["Chỉ (1,−1).", "Chỉ (0,0).", "Cả (1,−1) và (0,0)."],
          "answer": 0
        }
      ],
      [
        "Một trị riêng lặp",
        "A=[[2,1],[0,2]]. Có thể tìm hai vectơ riêng độc lập ứng với λ=2 không?",
        "Không. (A−2I)v=0 cho y=0, không gian riêng chỉ có chiều 1 dù bội đại số bằng 2.",
        {
          "prompt": "Không gian riêng ứng với λ=2 có số chiều bao nhiêu?",
          "choices": ["2", "1", "0"],
          "answer": 1
        }
      ],
      [
        "Trạng thái ổn định của dịch chuyển",
        "Mỗi kỳ, hai nhóm khách đổi nhóm theo A=[[0,9;0,2],[0,1;0,8]] (dấu chấm phẩy ngăn phần tử). Tìm tỉ lệ ổn định.",
        "Giải (A−I)p=0 và p₁+p₂=1: 0,1p₁=0,2p₂, nên p=(2/3,1/3).",
        {
          "prompt": "Chọn tỉ lệ ổn định (p₁,p₂).",
          "choices": ["(1/3,2/3)", "(2/3,1/3)", "(1/2,1/2)"],
          "answer": 1
        }
      ],
      [
        "Dao động và suy giảm",
        "Hai chế độ rung độc lập có trị riêng 0,8 và −0,5 theo mỗi bước. Sau 3 bước, một đơn vị biên độ trên mỗi chế độ còn bao nhiêu?",
        "Hai hệ số là 0,8³=0,512 và (−0,5)³=−0,125. Dấu âm thể hiện đảo pha.",
        {
          "prompt": "Hai hệ số còn lại sau ba bước là gì?",
          "choices": ["0,512 và −0,125", "0,512 và 0,125", "0,64 và 0,25"],
          "answer": 0
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Giá trị riêng và véc tơ riêng"
      },
      {
        "type": "paragraph",
        "text": "Cho A là ma trận vuông cấp n. Số λ được gọi là một giá trị riêng của A nếu tồn tại véc tơ x khác 0 sao cho Ax = λx. Véc tơ x được gọi là véc tơ riêng của A ứng với giá trị riêng λ."
      },
      {
        "type": "formula",
        "text": "Ax = λx, x ≠ 0   ⇔   (A − λI)x = 0 có nghiệm x khác 0."
      },
      {
        "type": "model"
      },
      {
        "type": "subsection",
        "text": "Phương trình đặc trưng"
      },
      {
        "type": "paragraph",
        "text": "λ là giá trị riêng khi và chỉ khi det(A − λI) = 0. Sau khi giải phương trình đặc trưng, tìm các nghiệm khác 0 của (A − λI)x = 0 ứng với mỗi λ."
      },
      {
        "type": "formula",
        "text": "det(A − λI) = 0;   Eλ = N(A − λI)."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ: A = [[1,−2],[1,4]]. Phương trình đặc trưng là λ² − 5λ + 6 = 0. Với λ = 2, lấy véc tơ riêng (−2,1). Với λ = 3, lấy véc tơ riêng (−1,1)."
      },
      {
        "type": "subsection",
        "text": "Một số tính chất"
      },
      {
        "type": "paragraph",
        "text": "Với Ax = λx, các lũy thừa của A tác động lên x bằng cách nhân x với lũy thừa tương ứng của λ. Nếu A khả nghịch thì x cũng là véc tơ riêng của A⁻¹ ứng với 1/λ."
      },
      {
        "type": "formula",
        "text": "Aᵏx = λᵏx;   p(A)x = p(λ)x với mọi đa thức p. Nếu A khả nghịch: A⁻¹x = λ⁻¹x."
      },
      {
        "type": "paragraph",
        "text": "Nếu kể các giá trị riêng λ₁, …, λₙ theo bội, tổng các giá trị riêng bằng vết tr(A) và tích bằng det A."
      },
      {
        "type": "formula",
        "text": "tr(A) = a₁₁ + ⋯ + aₙₙ = λ₁ + ⋯ + λₙ;   det A = λ₁⋯λₙ."
      },
      {
        "type": "section",
        "text": "II. Chéo hóa ma trận"
      },
      {
        "type": "paragraph",
        "text": "Ma trận vuông A được gọi là chéo hóa được nếu có ma trận S khả nghịch và ma trận đường chéo Λ sao cho S⁻¹AS = Λ."
      },
      {
        "type": "paragraph",
        "text": "Nếu A có n véc tơ riêng độc lập tuyến tính v₁, …, vₙ ứng với λ₁, …, λₙ, lập S = [v₁ … vₙ] và Λ = diag(λ₁, …, λₙ)."
      },
      {
        "type": "formula",
        "text": "AS = SΛ;   A = SΛS⁻¹;   Aᵏ = SΛᵏS⁻¹."
      },
      {
        "type": "paragraph",
        "text": "Khi một nghiệm đặc trưng xuất hiện nhiều lần, cần kiểm tra số véc tơ riêng độc lập. Có thể chéo hóa trên ℂ dù không chéo hóa được trên ℝ nếu các trị riêng cần dùng là số phức."
      }
    ]
  },
  {
    "id": "course-8",
    "title": "Tính trực giao",
    "description": "Không gian bù trực giao, cơ sở trực chuẩn và Gram–Schmidt.",
    "aliases": [],
    "questions": [
      [
        "Tích vô hướng",
        "u=(1,2,1), v=(2,−1,0). Hai vectơ có trực giao không?",
        "u·v=2−2+0=0, nên trực giao.",
        {
          "prompt": "Chọn kết luận và giá trị u·v.",
          "choices": ["Không trực giao, u·v=2.", "Trực giao, u·v=−2.", "Trực giao, u·v=0."],
          "answer": 2
        }
      ],
      [
        "Chuẩn hóa vectơ",
        "Chuẩn hóa v=(3,4) thành vectơ đơn vị cùng hướng.",
        "‖v‖=5, nên v/‖v‖=(3/5,4/5).",
        {
          "prompt": "Vectơ đơn vị cùng hướng với v là gì?",
          "choices": ["(3/5,4/5)", "(4/5,3/5)", "(3/25,4/25)"],
          "answer": 0
        }
      ],
      [
        "Vectơ trực giao với một đường",
        "Tìm một vectơ khác 0 trực giao với (2,1).",
        "Chọn (1,−2), vì tích vô hướng bằng 2−2=0.",
        {
          "prompt": "Vectơ nào khác 0 và trực giao với (2,1)?",
          "choices": ["(2,−1)", "(−2,−1)", "(1,−2)"],
          "answer": 2
        }
      ],
      [
        "Phần bù trực giao",
        "Cho W=span{(1,1,0),(0,0,1)}. Tìm một cơ sở của W⊥.",
        "Các điều kiện là x+y=0 và z=0. Cơ sở {(1,−1,0)}.",
        {
          "prompt": "Chọn một cơ sở của W⊥.",
          "choices": ["{(1,1,0)}", "{(1,−1,0)}", "{(0,0,1)}"],
          "answer": 1
        }
      ],
      [
        "Gram–Schmidt hai vectơ",
        "Trực chuẩn hóa u=(1,1,0), v=(1,0,1), theo thứ tự u rồi v.",
        "q₁=(1,1,0)/√2. Loại khỏi v thành phần (1/2,1/2,0), được (1/2,−1/2,1). Do đó q₂=(1,−1,2)/√6.",
        {
          "prompt": "Chọn cặp vectơ trực chuẩn theo đúng thứ tự.",
          "choices": ["(1,1,0)/√2 và (1,−1,2)/√6", "(1,1,0)/√2 và (1,0,1)/√2", "(1,1,0)/√2 và (1,1,−2)/√6"],
          "answer": 0
        }
      ],
      [
        "Tìm phần bù không gian cột",
        "A có các cột (1,0,1),(0,1,1). Tìm C(A)⊥.",
        "Giải Aᵀw=0: x+z=y+z=0, nên C(A)⊥=span{(1,1,−1)}.",
        {
          "prompt": "C(A)⊥ được sinh bởi vectơ nào?",
          "choices": ["(1,−1,1)", "(1,1,−1)", "(1,1,1)"],
          "answer": 1
        }
      ],
      [
        "Trực giao và độc lập",
        "Tập {(1,0),(0,0)} có các vectơ trực giao đôi một. Có là một cơ sở không?",
        "Không. Có vectơ 0 nên phụ thuộc tuyến tính. Kết luận độc lập đòi hỏi các vectơ trực giao đôi một đều khác 0.",
        {
          "prompt": "Tập đã cho có là một cơ sở không?",
          "choices": ["Có, vì tích vô hướng của hai vectơ bằng 0.", "Có, vì có hai vectơ trong ℝ².", "Không, vì chứa vectơ 0."],
          "answer": 2
        }
      ],
      [
        "Nhầm trực giao với trực chuẩn",
        "Các cột của Q là (2,0) và (0,3). QᵀQ có bằng I không?",
        "QᵀQ=diag(4,9). Các cột vuông góc nhưng có độ dài 2 và 3.",
        {
          "prompt": "Ma trận QᵀQ là gì?",
          "choices": ["diag(2,3)", "I₂", "diag(4,9)"],
          "answer": 2
        }
      ],
      [
        "Đo chuyển động theo trục cảm biến",
        "Hai trục đơn vị là q₁=(3/5,4/5), q₂=(−4/5,3/5). Tìm hai số đọc khi dịch chuyển v=(5,0) m.",
        "Lấy tích vô hướng do các trục trực chuẩn: (v·q₁,v·q₂)=(3,−4) m.",
        {
          "prompt": "Hai số đọc theo q₁ và q₂ là gì?",
          "choices": ["(−4,3) m", "(3,−4) m", "(3,4) m"],
          "answer": 1
        }
      ],
      [
        "Phân tách hai tín hiệu",
        "Hai mẫu s₁=(1,1), s₂=(1,−1). Tín hiệu y=(7,1) bằng a s₁+b s₂. Tìm a,b bằng trực giao.",
        "Chia tích vô hướng cho bình phương chuẩn: a=8/2=4, b=6/2=3.",
        {
          "prompt": "Hệ số (a,b) bằng gì?",
          "choices": ["(4,3)", "(3,4)", "(8,6)"],
          "answer": 0
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Trực giao và phần bù trực giao"
      },
      {
        "type": "subsection",
        "text": "1. Một số định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Véc tơ u trực giao với v nếu u·v = 0. Hai không gian con U và V của ℝⁿ trực giao nếu mọi véc tơ trong U đều trực giao với mọi véc tơ trong V."
      },
      {
        "type": "formula",
        "text": "N(A) ⟂ C(Aᵀ);   N(Aᵀ) ⟂ C(A)."
      },
      {
        "type": "paragraph",
        "text": "Mỗi hàng của A có tích vô hướng với x bằng 0 khi Ax = 0. Vì vậy x trực giao với mọi tổ hợp tuyến tính của các hàng của A."
      },
      {
        "type": "subsection",
        "text": "2. Phần bù trực giao"
      },
      {
        "type": "paragraph",
        "text": "Cho W là không gian con của ℝⁿ. Tập các véc tơ trực giao với mọi véc tơ trong W được gọi là phần bù trực giao của W, ký hiệu W⊥."
      },
      {
        "type": "formula",
        "text": "W⊥ = {x ∈ ℝⁿ | x·w = 0 với mọi w ∈ W};   N(A) = C(Aᵀ)⊥;   N(Aᵀ) = C(A)⊥."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ trong bài giảng: A = [[1,2,3,4],[2,5,3,1]]. Để tìm C(Aᵀ)⊥, giải Ax = 0. Lấy hàng 2 trừ hai lần hàng 1 cho hàng (0,1,−3,−7). Hai nghiệm đặc biệt là (−9,3,1,0) và (−18,7,0,1)."
      },
      {
        "type": "section",
        "text": "II. Phương pháp trực giao hóa Gram–Schmidt"
      },
      {
        "type": "subsection",
        "text": "1. Tập trực giao và trực chuẩn"
      },
      {
        "type": "paragraph",
        "text": "Một tập là trực giao nếu các véc tơ khác nhau đôi một có tích vô hướng bằng 0. Một tập là trực chuẩn nếu trực giao và mỗi véc tơ có chuẩn bằng 1."
      },
      {
        "type": "subsection",
        "text": "2. Phương pháp"
      },
      {
        "type": "paragraph",
        "text": "Với tập độc lập tuyến tính v₁, …, vₖ, lấy u₁ = v₁. Ở bước j, trừ khỏi vⱼ tổng các hình chiếu của nó lên những u đã tìm."
      },
      {
        "type": "formula",
        "text": "uⱼ = vⱼ − Σ [(vⱼ·uᵢ)/(uᵢ·uᵢ)]uᵢ, lấy tổng với i = 1, …, j − 1. Riêng q = v − [(v·u)/(u·u)]u."
      },
      {
        "type": "model"
      },
      {
        "type": "paragraph",
        "text": "Các u khác 0 tạo thành tập trực giao và sinh cùng không gian như tập ban đầu. Chia từng u cho ‖u‖ để được tập trực chuẩn."
      },
      {
        "type": "section",
        "text": "III. Ma trận trực giao"
      },
      {
        "type": "paragraph",
        "text": "Ma trận vuông Q là trực giao khi QᵀQ = QQᵀ = I, tương đương Q⁻¹ = Qᵀ. Các hàng và các cột của Q đều là các hệ trực chuẩn."
      },
      {
        "type": "formula",
        "text": "det Q = ±1;   (Qu)·(Qv) = u·v;   ‖Qu‖ = ‖u‖."
      },
      {
        "type": "paragraph",
        "text": "Muốn kiểm tra A trực giao, có thể tính AᵀA rồi so sánh với I; tương đương kiểm tra chuẩn từng cột và tích vô hướng của các cặp cột."
      }
    ]
  },
  {
    "id": "course-9",
    "title": "Phép chiếu và phương pháp bình phương tối thiểu",
    "description": "Chiếu vuông góc và xấp xỉ dữ liệu bằng tổng sai số bình phương nhỏ nhất.",
    "aliases": [
      "projection"
    ],
    "questions": [
      [
        "Chiếu lên trục",
        "Chiếu v=(3,−4) lên trục x.",
        "Giữ tọa độ x và bỏ thành phần vuông góc, được (3,0).",
        {
          "prompt": "Hình chiếu của v lên trục x là gì?",
          "choices": ["(0,−4)", "(3,0)", "(3,−4)"],
          "answer": 1
        }
      ],
      [
        "Chiếu lên đường",
        "Chiếu v=(3,1) lên span{u}, với u=(1,1).",
        "Hệ số (v·u)/(u·u)=4/2=2. Hình chiếu (2,2).",
        {
          "prompt": "Hình chiếu lên span{u} là gì?",
          "choices": ["(2,2)", "(4,4)", "(3,3)"],
          "answer": 0
        }
      ],
      [
        "Sai số vuông góc",
        "Với v=(3,1) và hình chiếu p=(2,2) lên y=x, tìm phần dư và độ dài.",
        "e=v−p=(1,−1), độ dài √2. e·(1,1)=0.",
        {
          "prompt": "Phần dư và độ dài là gì?",
          "choices": ["(1,−1), độ dài 2", "(1,1), độ dài √2", "(1,−1), độ dài √2"],
          "answer": 2
        }
      ],
      [
        "Ma trận chiếu",
        "Lập ma trận phép chiếu vuông góc lên span{(2,1)}.",
        "P=uuᵀ/(uᵀu)=[[4,2],[2,1]]/5.",
        {
          "prompt": "Ma trận chiếu P bằng gì?",
          "choices": ["[[4,2],[2,1]]", "[[1,2],[2,4]]/5", "[[4,2],[2,1]]/5"],
          "answer": 2
        }
      ],
      [
        "Lập phương trình chuẩn",
        "A=[[1,0],[1,1],[1,2]], b=(1,2,2). Lập AᵀAx=Aᵀb.",
        "AᵀA=[[3,3],[3,5]], Aᵀb=(5,6)ᵀ.",
        {
          "prompt": "Chọn AᵀA và Aᵀb đúng.",
          "choices": ["[[3,3],[3,5]] và (5,6)ᵀ", "[[3,3],[3,5]] và (5,5)ᵀ", "[[3,5],[5,3]] và (5,6)ᵀ"],
          "answer": 0
        }
      ],
      [
        "Giải bình phương tối thiểu",
        "Tìm đường y=a+bx theo bình phương tối thiểu cho (0,1),(1,2),(2,2).",
        "Hệ chuẩn 3a+3b=5, 3a+5b=6. b=1/2, a=7/6.",
        {
          "prompt": "Hệ số (a,b) của đường tốt nhất bằng gì?",
          "choices": ["(1/2,7/6)", "(7/6,1/2)", "(1,1/2)"],
          "answer": 1
        }
      ],
      [
        "Mẫu số trong phép chiếu",
        "Chiếu v=(4,0) lên span{(2,1)}. Vì sao dùng p=(v·u)u là sai?",
        "u không đơn vị. Phải chia cho ‖u‖²=5. Kết quả p=(16/5,8/5).",
        {
          "prompt": "Hình chiếu đúng của v là gì?",
          "choices": ["(16/5,8/5)", "(16,8)", "(8/5,16/5)"],
          "answer": 0
        }
      ],
      [
        "Có nhiều nghiệm nhưng chỉ một ảnh",
        "Hai cột của A đều là (1,1)ᵀ, b=(1,3)ᵀ. Tìm mọi nghiệm bình phương tối thiểu và ảnh Ax.",
        "Chiếu b lên span{(1,1)} được (2,2), duy nhất. Mọi (x₁,x₂) với x₁+x₂=2 đều đạt sai số nhỏ nhất.",
        {
          "prompt": "Chọn tập nghiệm bình phương tối thiểu và ảnh tương ứng.",
          "choices": ["Chỉ x=(1,1)ᵀ; Ax=(2,2)ᵀ.", "x₁+x₂=4; Ax=(4,4)ᵀ.", "x₁+x₂=2; Ax=(2,2)ᵀ."],
          "answer": 2
        }
      ],
      [
        "Hiệu chuẩn cảm biến",
        "Ba cặp chuẩn (đầu vào, số đọc) là (0,1),(1,3),(2,5). Dùng y=a+bx để dự đoán số đọc tại x=3.",
        "Các điểm nằm đúng trên đường y=1+2x, nên đây cũng là nghiệm bình phương tối thiểu. Dự đoán 7.",
        {
          "prompt": "Số đọc dự đoán tại x=3 là bao nhiêu?",
          "choices": ["6", "7", "8"],
          "answer": 1
        }
      ],
      [
        "Bình quân số đo nhiễu",
        "Đo một chiều dài ba lần được 9,8 m, 10,0 m, 10,5 m. Tìm giá trị hằng tối thiểu hóa tổng bình phương sai số.",
        "Phương trình chuẩn cho cột toàn số 1 là 3c=30,3. Ước lượng c=10,1 m.",
        {
          "prompt": "Giá trị chiều dài tối ưu là bao nhiêu?",
          "choices": ["10,0 m", "10,1 m", "10,5 m"],
          "answer": 1
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Phép chiếu"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Cho ma trận A cỡ m × n và b ∈ ℝᵐ. Hình chiếu của b trên không gian cột C(A) là véc tơ p ∈ C(A) sao cho sai số e = b − p trực giao với mọi véc tơ thuộc C(A)."
      },
      {
        "type": "formula",
        "text": "p = Ax̂,   e = b − Ax̂,   Aᵀe = 0."
      },
      {
        "type": "subsection",
        "text": "2. Cách tìm hình chiếu"
      },
      {
        "type": "paragraph",
        "text": "Vì e trực giao với mọi cột của A, ta có phương trình chuẩn tắc AᵀAx̂ = Aᵀb. Nếu AᵀA khả nghịch thì tính x̂ rồi lấy p = Ax̂. Nếu AᵀA không khả nghịch, chọn D gồm các cột độc lập của A tạo thành một cơ sở của C(A) rồi dùng D thay cho A."
      },
      {
        "type": "formula",
        "text": "x̂ = (AᵀA)⁻¹Aᵀb;   p = A(AᵀA)⁻¹Aᵀb;   P = A(AᵀA)⁻¹Aᵀ."
      },
      {
        "type": "subsection",
        "text": "3. Tính chất"
      },
      {
        "type": "paragraph",
        "text": "Hình chiếu p trên C(A) luôn tồn tại và duy nhất. Với mọi y ∈ C(A), ta có ‖b − p‖ ≤ ‖b − y‖. Hệ số x̂ dùng để biểu diễn p có thể không duy nhất."
      },
      {
        "type": "paragraph",
        "text": "Nếu P là ma trận chiếu vuông góc, Pᵀ = P và P² = P. Chiếu lần thứ hai không thay đổi kết quả."
      },
      {
        "type": "formula",
        "text": "‖b − y‖² = ‖b − p‖² + ‖p − y‖²."
      },
      {
        "type": "section",
        "text": "II. Phương pháp bình phương tối thiểu"
      },
      {
        "type": "subsection",
        "text": "1. Các khái niệm và cách tìm nghiệm"
      },
      {
        "type": "paragraph",
        "text": "Phương pháp bình phương tối thiểu dùng để tìm nghiệm gần đúng cho hệ phương trình tuyến tính vô nghiệm. Nếu b không thuộc C(A), chọn p ∈ C(A) gần b nhất, rồi giải Ax = p."
      },
      {
        "type": "paragraph",
        "text": "Nghiệm bình phương tối thiểu của Ax = b là nghiệm của AᵀAx = Aᵀb. Nếu A có các cột độc lập thì nghiệm là duy nhất. Nếu các cột phụ thuộc tuyến tính, tìm hình chiếu p bằng một cơ sở của C(A), rồi giải Ax = p để mô tả các nghiệm."
      },
      {
        "type": "subsection",
        "text": "2. Tìm một đường gần nhất các điểm cho trước"
      },
      {
        "type": "paragraph",
        "text": "Cho m điểm (tᵢ,yᵢ), tìm đường y = f(t) = C₀ + C₁t + ⋯ + Cₙtⁿ sao cho tổng bình phương các sai số nhỏ nhất. Lấy hàng i của A là (1,tᵢ,…,tᵢⁿ), cột chưa biết là (C₀,…,Cₙ)ᵀ và cột số đo là (y₁,…,yₘ)ᵀ."
      },
      {
        "type": "formula",
        "text": "Với đường thẳng y = a + bt: S(a,b) = Σᵢ [a + btᵢ − yᵢ]²."
      },
      {
        "type": "model"
      },
      {
        "type": "paragraph",
        "text": "Ví dụ trong bài giảng: tìm parabol gần nhất bốn điểm (0,12), (1,8), (2,16), (3,16)."
      },
      {
        "type": "formula",
        "text": "A = [[1,0,0],[1,1,1],[1,2,4],[1,3,9]], b = (12,8,16,16)ᵀ."
      },
      {
        "type": "formula",
        "text": "AᵀA = [[4,6,14],[6,14,36],[14,36,98]], Aᵀb = (52,88,216)ᵀ."
      },
      {
        "type": "paragraph",
        "text": "Giải hệ chuẩn tắc được C₀ = 11, C₁ = −1 và C₂ = 1. Parabol xấp xỉ là y = 11 − t + t²."
      }
    ]
  },
  {
    "id": "course-10",
    "title": "Ma trận đối xứng và ma trận xác định dương",
    "description": "Tính đối xứng, dạng toàn phương và chuẩn.",
    "aliases": [],
    "questions": [
      [
        "Nhận biết đối xứng",
        "A=[[2,3],[3,1]] có đối xứng không?",
        "Có, Aᵀ=A vì hai phần tử ngoài đường chéo bằng nhau.",
        {
          "prompt": "Kết luận nào đúng về A?",
          "choices": ["A không đối xứng vì a₁₁≠a₂₂.", "A không đối xứng vì a₁₂≠0.", "A đối xứng vì Aᵀ=A."],
          "answer": 2
        }
      ],
      [
        "Đọc tính xác định dương",
        "diag(2,5,1) có xác định dương không?",
        "Có. Dạng toàn phương 2x²+5y²+z² dương với mọi vectơ khác 0.",
        {
          "prompt": "Ma trận chéo đã cho thuộc loại nào?",
          "choices": ["Xác định dương.", "Xác định âm.", "Không xác định."],
          "answer": 0
        }
      ],
      [
        "Chuẩn Euclid",
        "Tính ‖(2,−3,6)‖₂.",
        "√(4+9+36)=7.",
        {
          "prompt": "Chuẩn Euclid bằng bao nhiêu?",
          "choices": ["7", "11", "49"],
          "answer": 0
        }
      ],
      [
        "Kiểm tra bằng định thức con chính dẫn đầu",
        "Xét tính xác định dương của [[4,2],[2,2]].",
        "Ma trận đối xứng, định thức con dẫn đầu là 4 và 8−4=4, đều dương. Theo Sylvester, A xác định dương.",
        {
          "prompt": "Kết quả kiểm tra theo tiêu chuẩn Sylvester là gì?",
          "choices": ["Hai định thức con dẫn đầu bằng 4 và 2; A xác định dương.", "Hai định thức con dẫn đầu bằng 4 và 4; A xác định dương.", "Hai định thức con dẫn đầu bằng 4 và 0; A nửa xác định dương."],
          "answer": 1
        }
      ],
      [
        "Chéo hóa trực giao",
        "Tìm hai vectơ riêng trực chuẩn của [[3,1],[1,3]].",
        "(1,1)/√2 ứng trị riêng 4; (1,−1)/√2 ứng trị riêng 2. Hai vectơ có chuẩn 1 và vuông góc.",
        {
          "prompt": "Chọn các vectơ riêng trực chuẩn ứng với 4 và 2, theo thứ tự.",
          "choices": ["(1,−1)/√2 và (1,1)/√2", "(1,1) và (1,−1)", "(1,1)/√2 và (1,−1)/√2"],
          "answer": 2
        }
      ],
      [
        "Chuẩn Frobenius",
        "Tính chuẩn Frobenius của [[1,−2],[2,0]].",
        "Cộng bình phương mọi phần tử rồi lấy căn: √(1+4+4)=3.",
        {
          "prompt": "Chuẩn Frobenius bằng bao nhiêu?",
          "choices": ["3", "9", "√5"],
          "answer": 0
        }
      ],
      [
        "Định thức dương chưa đủ",
        "A=diag(−2,−3) có det A=6. Kết luận A xác định dương đúng không?",
        "Sai. Với x=e₁ thì xᵀAx=−2. Cả hai trị riêng âm nên A xác định âm.",
        {
          "prompt": "A thuộc loại nào?",
          "choices": ["Xác định dương.", "Không xác định.", "Xác định âm."],
          "answer": 2
        }
      ],
      [
        "Dương và nửa xác định dương",
        "Xét [[1,1],[1,1]] là xác định dương hay nửa xác định dương. Chỉ ra vectơ kiểm tra.",
        "xᵀAx=(x₁+x₂)²≥0, nhưng bằng 0 tại (1,−1) khác 0. Vậy nửa xác định dương.",
        {
          "prompt": "Chọn kết luận và vectơ cho xᵀAx=0.",
          "choices": ["Nửa xác định dương; (1,−1).", "Xác định dương; (1,−1).", "Nửa xác định dương; (1,1)."],
          "answer": 0
        }
      ],
      [
        "Mô hình năng lượng lò xo",
        "E(x,y)=1/2(4x²+4xy+2y²). Trạng thái (0,0) có là điểm cân bằng với năng lượng tối thiểu duy nhất không?",
        "A=[[4,2],[2,2]] có các định thức chính dẫn đầu 4,4 đều dương. E>0 với mọi (x,y) khác gốc, nên có.",
        {
          "prompt": "Kết luận nào đúng về điểm (0,0)?",
          "choices": ["Là điểm cực đại duy nhất với E=0.", "Là điểm cực tiểu duy nhất với E=0.", "Cùng mọi điểm trên y=−x đạt cực tiểu."],
          "answer": 1
        }
      ],
      [
        "Xét ma trận hiệp phương sai",
        "Cho ma trận hiệp phương sai [[4,2],[2,1]]. Một hướng nào có phương sai bằng 0 và điều đó có nghĩa gì?",
        "Dạng toàn phương (2x+y)². Hướng (1,−2) có phương sai 0: tổ hợp tuyến tính đó không dao động.",
        {
          "prompt": "Hướng khác 0 nào có phương sai bằng 0?",
          "choices": ["(2,1)", "(1,−2)", "(1,2)"],
          "answer": 1
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Ma trận đối xứng"
      },
      {
        "type": "paragraph",
        "text": "Ma trận vuông A = [aᵢⱼ] cấp n được gọi là đối xứng nếu aᵢⱼ = aⱼᵢ với mọi i,j, hay A = Aᵀ. Với mọi ma trận thực A, AᵀA và AAᵀ đều đối xứng. Ma trận kề của đa đồ thị vô hướng cũng đối xứng."
      },
      {
        "type": "paragraph",
        "text": "Với hai ma trận đối xứng cùng cấp, tổng, hiệu và các lũy thừa là đối xứng. Tích AB đối xứng khi và chỉ khi AB = BA. Nếu A có nghịch đảo thì A⁻¹ đối xứng."
      },
      {
        "type": "paragraph",
        "text": "Các giá trị riêng của ma trận đối xứng thực đều thực. Các véc tơ riêng ứng với các giá trị riêng khác nhau trực giao. Chọn một cơ sở trực chuẩn gồm toàn véc tơ riêng."
      },
      {
        "type": "formula",
        "text": "A = QΛQᵀ,   QᵀQ = I."
      },
      {
        "type": "section",
        "text": "II. Ma trận xác định dương"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Xét q(x) = xᵀAx với mọi x khác 0. Ma trận A xác định dương nếu q(x) > 0, bán xác định dương nếu q(x) ≥ 0, xác định âm nếu q(x) < 0 và bán xác định âm nếu q(x) ≤ 0. Nếu q nhận cả giá trị dương lẫn âm thì dạng toàn phương không xác định."
      },
      {
        "type": "formula",
        "text": "Ví dụ mô hình: A = diag(1, λ),   q(x,y) = x² + λy²."
      },
      {
        "type": "model"
      },
      {
        "type": "paragraph",
        "text": "Khi A không đối xứng, có thể xét phần đối xứng của A vì phần phản đối xứng có xᵀKx = 0."
      },
      {
        "type": "formula",
        "text": "xᵀAx = xᵀ[(A + Aᵀ)/2]x."
      },
      {
        "type": "subsection",
        "text": "2. Tính chất của ma trận đối xứng xác định dương"
      },
      {
        "type": "paragraph",
        "text": "Đối với A đối xứng, các điều kiện sau tương đương: xác định dương, mọi giá trị riêng dương, mọi trụ của khử Gauss không đổi hàng dương, và mọi định thức con chính dẫn đầu dương."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ: A = [[1,2],[2,6]]. Hai định thức con chính dẫn đầu là 1 và 2. Khử hàng 2 được hàng (0,2). Hai trụ đều dương."
      },
      {
        "type": "paragraph",
        "text": "Nếu A là ma trận đối xứng xác định dương, có thể phân tích A = LDLᵀ với D đường chéo dương. Phân tích Cholesky cho A = GGᵀ, trong đó G là ma trận tam giác dưới có đường chéo dương."
      },
      {
        "type": "subsection",
        "text": "3. Áp dụng"
      },
      {
        "type": "paragraph",
        "text": "Tại điểm dừng của một hàm hai biến, xét ma trận Hessian. Nếu Hessian xác định dương, điểm là cực tiểu địa phương. Nếu xác định âm, điểm là cực đại địa phương. Nếu Hessian không xác định, điểm là điểm yên ngựa. Trường hợp bán xác định cần khảo sát thêm."
      },
      {
        "type": "paragraph",
        "text": "Với elip ax² + 2bxy + cy² = 1, a > 0 và ac > b², lập ma trận A = [[a,b],[b,c]]. Dùng một cơ sở trực chuẩn gồm các véc tơ riêng để chuyển phương trình về dạng chính tắc."
      },
      {
        "type": "formula",
        "text": "(x,y) = Q(X,Y);   λ₁X² + λ₂Y² = 1."
      },
      {
        "type": "paragraph",
        "text": "Với dạng toàn phương bất kỳ, gom các hệ số thành ma trận đối xứng: hệ số của xᵢ² là aᵢᵢ, hệ số của xᵢxⱼ là 2aᵢⱼ khi i ≠ j."
      },
      {
        "type": "section",
        "text": "III. Chuẩn của véc tơ, chuẩn của ma trận"
      },
      {
        "type": "subsection",
        "text": "1. Chuẩn véc tơ"
      },
      {
        "type": "paragraph",
        "text": "Một chuẩn trên V là một hàm nhận giá trị thực không âm, bằng 0 chỉ tại véc tơ 0, thuần nhất tuyệt đối và thỏa bất đẳng thức tam giác."
      },
      {
        "type": "formula",
        "text": "‖x‖₁ = Σᵢ |xᵢ|;   ‖x‖₂ = √(Σᵢ |xᵢ|²);   ‖x‖∞ = maxᵢ |xᵢ|."
      },
      {
        "type": "formula",
        "text": "‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁ ≤ √n‖x‖₂ ≤ n‖x‖∞."
      },
      {
        "type": "paragraph",
        "text": "Hai chuẩn tương đương nếu có các hằng số dương C, D sao cho C‖x‖α ≤ ‖x‖β ≤ D‖x‖α với mọi x."
      },
      {
        "type": "subsection",
        "text": "2. Chuẩn ma trận"
      },
      {
        "type": "paragraph",
        "text": "Chuẩn ma trận thỏa tính xác định, thuần nhất tuyệt đối và bất đẳng thức tam giác."
      },
      {
        "type": "formula",
        "text": "‖A‖₁ = maxⱼ Σᵢ |aᵢⱼ|;   ‖A‖∞ = maxᵢ Σⱼ |aᵢⱼ|;   ‖A‖₂ = σmax(A) = √λmax(AᵀA)."
      },
      {
        "type": "formula",
        "text": "‖A‖₂,₁ = Σⱼ ‖cⱼ‖₂ với cⱼ là cột thứ j;   ‖A‖F = √(Σᵢⱼ |aᵢⱼ|²)."
      },
      {
        "type": "paragraph",
        "text": "Chuẩn cảm sinh theo chuẩn véc tơ là supremum của ‖Ax‖/‖x‖ với x khác 0, tương đương supremum của ‖Ax‖ trên mặt cầu đơn vị."
      }
    ]
  },
  {
    "id": "course-11",
    "title": "Ma trận đồng dạng và phân tích giá trị suy biến (SVD)",
    "description": "Đồng dạng, dạng Jordan, giá trị suy biến và xấp xỉ hạng thấp.",
    "aliases": [],
    "questions": [
      [
        "Đọc phép đồng dạng",
        "A=PBP⁻¹ với P khả nghịch. Viết B theo A và P.",
        "Nhân bên trái P⁻¹, bên phải P: B=P⁻¹AP.",
        {
          "prompt": "Biểu diễn B theo A và P.",
          "choices": ["P⁻¹AP", "PAP⁻¹", "P⁻¹AP⁻¹"],
          "answer": 0
        }
      ],
      [
        "Giá trị suy biến của ma trận chéo",
        "Tìm các giá trị suy biến của diag(−4,2).",
        "AᵀA=diag(16,4). Lấy căn các trị riêng, được 4 và 2.",
        {
          "prompt": "Hai giá trị suy biến là gì?",
          "choices": ["−4 và 2", "16 và 4", "4 và 2"],
          "answer": 2
        }
      ],
      [
        "Đếm giá trị suy biến dương",
        "Ma trận 4×3 có hạng 2. Có bao nhiêu giá trị suy biến dương?",
        "Có đúng 2, bằng hạng của ma trận.",
        {
          "prompt": "Có bao nhiêu giá trị suy biến dương?",
          "choices": ["2", "3", "4"],
          "answer": 0
        }
      ],
      [
        "Đổi chỗ hai vectơ cơ sở",
        "A=diag(2,5), P=[[0,1],[1,0]]. Tính P⁻¹AP.",
        "P⁻¹=P. Hoán đổi hai tọa độ cho diag(5,2).",
        {
          "prompt": "Kết quả P⁻¹AP là ma trận nào?",
          "choices": ["diag(2,5)", "diag(−2,−5)", "diag(5,2)"],
          "answer": 2
        }
      ],
      [
        "SVD của ma trận hạng một",
        "Viết SVD của A=[[0,3],[0,0]] với giá trị suy biến lớn nhất đứng đầu.",
        "Chọn U=I, Σ=diag(3,0) và V=[[0,1],[1,0]]. Khi đó UΣVᵀ=A.",
        {
          "prompt": "Đặt P=[[0,1],[1,0]]. Chọn một phân tích A=UΣVᵀ.",
          "choices": ["U=P, Σ=diag(3,0), V=I", "U=I, Σ=diag(3,0), V=P", "U=I, Σ=diag(0,3), V=I"],
          "answer": 1
        }
      ],
      [
        "Lũy thừa khối Jordan",
        "Tính J⁵ với J=[[2,1],[0,2]].",
        "J=2I+N, N²=0. J⁵=2⁵I+5·2⁴N=[[32,80],[0,32]].",
        {
          "prompt": "Ma trận J⁵ bằng gì?",
          "choices": ["[[32,80],[0,32]]", "[[32,16],[0,32]]", "[[32,5],[0,32]]"],
          "answer": 0
        }
      ],
      [
        "Trị riêng giống nhau chưa đủ",
        "A=I₂ và B=[[1,1],[0,1]]. Hai ma trận có đồng dạng không?",
        "Không. Mọi P⁻¹I₂P đều bằng I₂. Tương đương, không gian riêng ứng với 1 của B chỉ có chiều 1.",
        {
          "prompt": "Hai ma trận có đồng dạng không?",
          "choices": ["Có, vì hai ma trận có cùng trị riêng.", "Không, vì mọi ma trận đồng dạng với I₂ đều bằng I₂.", "Có, vì hai ma trận có cùng định thức."],
          "answer": 1
        }
      ],
      [
        "Giá trị suy biến có âm?",
        "Với A=diag(−3,1), hãy giải thích cách SVD biểu diễn dấu âm.",
        "Σ=diag(3,1) không âm. Chọn U=diag(−1,1), V=I, thì dấu âm được chứa trong U.",
        {
          "prompt": "Chọn một bộ U, Σ, V biểu diễn A.",
          "choices": ["U=I, Σ=diag(−3,1), V=I", "U=I, Σ=diag(3,1), V=I", "U=diag(−1,1), Σ=diag(3,1), V=I"],
          "answer": 2
        }
      ],
      [
        "Nén ảnh theo hạng",
        "Ảnh xám 100×80 được xấp xỉ hạng 5. Đếm số phần tử cần lưu cho U₅, 5 giá trị suy biến và V₅.",
        "100·5+5+80·5=905, so với 8000 điểm ảnh ban đầu. Chưa tính metadata và độ chính xác lưu trữ.",
        {
          "prompt": "Số phần tử cần lưu là bao nhiêu?",
          "choices": ["900", "8.000", "905"],
          "answer": 2
        }
      ],
      [
        "Giữ hướng tín hiệu mạnh nhất",
        "Một phép đo có các giá trị suy biến 9,4,1. Xấp xỉ giữ hạng 1. Tính sai số Frobenius và tỉ lệ năng lượng giữ lại.",
        "Sai số √(4²+1²)=√17. Năng lượng giữ lại 81/(81+16+1)=81/98, khoảng 82,65%.",
        {
          "prompt": "Sai số Frobenius và tỉ lệ năng lượng giữ lại là gì?",
          "choices": ["17 và 81/98", "√17 và 81/98", "√17 và 9/14"],
          "answer": 1
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Ma trận đồng dạng"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa và tính chất"
      },
      {
        "type": "paragraph",
        "text": "Hai ma trận vuông A, B cùng cấp được gọi là đồng dạng nếu tồn tại ma trận khả nghịch M cùng cấp sao cho B = M⁻¹AM."
      },
      {
        "type": "paragraph",
        "text": "Nếu Av = λv thì B(M⁻¹v) = λ(M⁻¹v). Hai ma trận đồng dạng có cùng hạng, định thức, vết và đa thức đặc trưng. Chúng có cùng các giá trị riêng kể theo bội. Hai ma trận có cùng đa thức đặc trưng vẫn có thể không đồng dạng."
      },
      {
        "type": "formula",
        "text": "B − λI = M⁻¹(A − λI)M;   Bᵏ = M⁻¹AᵏM."
      },
      {
        "type": "paragraph",
        "text": "Ma trận chéo hóa được khi đồng dạng với một ma trận đường chéo. Nếu A và B đồng dạng, các đa thức tương ứng của chúng cũng đồng dạng."
      },
      {
        "type": "subsection",
        "text": "2. Dạng Jordan"
      },
      {
        "type": "paragraph",
        "text": "Khối Jordan Jₖ(λ) có λ trên đường chéo, các số 1 trên đường ngay phía trên đường chéo và 0 ở các vị trí còn lại. Dạng Jordan là ma trận khối chéo gồm các khối như vậy."
      },
      {
        "type": "paragraph",
        "text": "Khi đa thức đặc trưng tách hoàn toàn, ma trận A đồng dạng với một dạng Jordan. Số khối ứng với λ bằng dim N(A − λI); tổng kích thước các khối đó bằng bội đại số k của λ."
      },
      {
        "type": "formula",
        "text": "Nếu xₗ là số khối cỡ l ứng với λ: Σₗ xₗ = dim N(A − λI),   Σₗ l·xₗ = k."
      },
      {
        "type": "paragraph",
        "text": "Nếu hai điều kiện này chưa xác định duy nhất kích thước, xét thêm đa thức tối tiểu hoặc các số chiều dim N((A − λI)ʲ). Hai ma trận đồng dạng khi các khối Jordan giống nhau, có thể khác thứ tự."
      },
      {
        "type": "section",
        "text": "II. Phân tích giá trị suy biến"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Với ma trận thực A cỡ m × n, tồn tại các ma trận trực giao U cỡ m × m và V cỡ n × n sao cho A = UΣVᵀ. Σ cỡ m × n, có các giá trị suy biến σᵢ ≥ 0 trên đường chéo và mọi phần tử ngoài đường chéo bằng 0."
      },
      {
        "type": "formula",
        "text": "A = UΣVᵀ,   UᵀU = I,   VᵀV = I;   σᵢ = √λᵢ(AᵀA)."
      },
      {
        "type": "model"
      },
      {
        "type": "subsection",
        "text": "2. Tính chất"
      },
      {
        "type": "paragraph",
        "text": "Nếu r = rank A, có đúng r giá trị suy biến dương. r cột đầu của V là cơ sở trực chuẩn của C(Aᵀ), các cột còn lại là cơ sở trực chuẩn của N(A). r cột đầu của U sinh C(A), các cột còn lại sinh N(Aᵀ)."
      },
      {
        "type": "formula",
        "text": "A = σ₁u₁v₁ᵀ + ⋯ + σᵣuᵣvᵣᵀ."
      },
      {
        "type": "subsection",
        "text": "3. Cách tìm phân tích SVD"
      },
      {
        "type": "paragraph",
        "text": "Tính AᵀA, tìm các véc tơ riêng đơn vị trực giao vᵢ và sắp theo giá trị riêng không tăng. Với σᵢ > 0, lấy uᵢ = Avᵢ/σᵢ. Bổ sung các cột còn thiếu bằng một cơ sở trực chuẩn của N(Aᵀ). Đặt các σᵢ lên đường chéo của Σ."
      }
    ]
  },
  {
    "id": "course-12",
    "title": "Phép biến đổi tuyến tính",
    "description": "Ánh xạ tuyến tính, phép quay, ảnh, hạt nhân và ma trận biểu diễn.",
    "aliases": [
      "matrix"
    ],
    "questions": [
      [
        "Kiểm tra tuyến tính",
        "Cho T(x,y)=(2x,y−x). T có tuyến tính không?",
        "Có, vì T(x,y)=[[2,0],[−1,1]](x,y)ᵀ.",
        {
          "prompt": "Kết luận nào đúng về T?",
          "choices": ["T tuyến tính; ma trận chuẩn là [[2,0],[−1,1]].", "T không tuyến tính vì hai tọa độ đầu ra khác nhau.", "T tuyến tính; ma trận chuẩn là [[2,0],[1,1]]."],
          "answer": 0
        }
      ],
      [
        "Tính ảnh của vectơ",
        "Với A=[[1,2],[0,−1]], tính T(3,1)=A(3,1)ᵀ.",
        "T(3,1)=(5,−1).",
        {
          "prompt": "Ảnh T(3,1) là gì?",
          "choices": ["(5,1)", "(5,−1)", "(7,−1)"],
          "answer": 1
        }
      ],
      [
        "Tìm ma trận từ ảnh cơ sở",
        "Biết T(e₁)=(1,0,2), T(e₂)=(−1,3,0). Lập ma trận chuẩn.",
        "Đặt các ảnh làm cột: [[1,−1],[0,3],[2,0]].",
        {
          "prompt": "Ma trận chuẩn nào có hai cột đúng thứ tự?",
          "choices": ["[[1,−1],[0,3],[2,0]]", "[[1,0,2],[−1,3,0]]", "[[-1,1],[3,0],[0,2]]"],
          "answer": 0
        }
      ],
      [
        "Ảnh và hạt nhân",
        "T(x,y,z)=(x+y,z). Tìm cơ sở ker T và im T.",
        "ker T=span{(1,−1,0)}. Vì mọi (a,b) nhận được từ (a,0,b), im T=ℝ² với cơ sở chuẩn.",
        {
          "prompt": "Chọn hạt nhân và ảnh của T.",
          "choices": ["ker T=span{(1,1,0)}; im T=ℝ².", "ker T={0}; im T=span{(1,0)}.", "ker T=span{(1,−1,0)}; im T=ℝ²."],
          "answer": 2
        }
      ],
      [
        "Hợp hai phép biến đổi",
        "Quay ngược 90° quanh gốc, rồi co trục x với hệ số 2. Tìm ảnh (3,1) và ma trận hợp.",
        "Quay được (−1,3), sau đó thành (−2,3). Ma trận là [[2,0],[0,1]][[0,−1],[1,0]]=[[0,−2],[1,0]].",
        {
          "prompt": "Ảnh của (3,1) và ma trận hợp bằng gì?",
          "choices": ["(−1,6) và [[0,−1],[2,0]]", "(2,−3) và [[0,2],[−1,0]]", "(−2,3) và [[0,−2],[1,0]]"],
          "answer": 2
        }
      ],
      [
        "Đổi ma trận theo cơ sở",
        "T có A=diag(2,3), với cơ sở B=((1,1),(0,1)). Tìm [T]ᴮ.",
        "T(b₁)=(2,3)=2b₁+b₂; T(b₂)=(0,3)=3b₂. Vậy [T]ᴮ=[[2,0],[1,3]].",
        {
          "prompt": "Ma trận [T]ᴮ là gì?",
          "choices": ["[[2,0],[1,3]]", "[[2,0],[0,3]]", "[[2,1],[0,3]]"],
          "answer": 0
        }
      ],
      [
        "Tịnh tiến giữ đường thẳng",
        "T(x,y)=(x+1,y) gửi đường thẳng thành đường thẳng. Nó có tuyến tính không?",
        "Không. T(0,0)=(1,0)≠(0,0). Đây là ánh xạ affine.",
        {
          "prompt": "Chọn lập luận đúng.",
          "choices": ["T tuyến tính vì ảnh của một đường thẳng là đường thẳng.", "T không tuyến tính vì T(0,0)=(1,0).", "T tuyến tính vì T(0,0)=(0,0)."],
          "answer": 1
        }
      ],
      [
        "Ma trận có hình dạng phù hợp?",
        "A kích thước 2×3 và có hạng 2. T:ℝ³→ℝ², T(x)=Ax, có vừa đơn ánh vừa toàn ánh?",
        "Toàn ánh do hạng bằng 2. Không đơn ánh vì dim ker T=3−2=1.",
        {
          "prompt": "T có tính đơn ánh và toàn ánh thế nào?",
          "choices": ["Toàn ánh, không đơn ánh.", "Đơn ánh, không toàn ánh.", "Vừa đơn ánh vừa toàn ánh."],
          "answer": 0
        }
      ],
      [
        "Đổi trục bản đồ",
        "Robot đo độ dời (4,−3) m trong hệ trục gắn trên thân. Để đổi sang tọa độ bản đồ, quay vectơ 90° ngược chiều kim đồng hồ. Tính tọa độ độ dời trên bản đồ.",
        "R₉₀(x,y)=(−y,x). Độ dời trên bản đồ là (3,4) m.",
        {
          "prompt": "Độ dời trên bản đồ là gì?",
          "choices": ["(−3,−4) m", "(4,3) m", "(3,4) m"],
          "answer": 2
        }
      ],
      [
        "Bóng vật thể theo phương z",
        "Camera trực giao bỏ tọa độ z. Hai điểm P=(2,1,5), Q=(2,1,7) có phân biệt được trên ảnh không? Liên hệ với hạt nhân.",
        "Cả hai cho ảnh (2,1). Hiệu Q−P=(0,0,2) thuộc ker, trục z.",
        {
          "prompt": "Chọn kết luận về ảnh P và Q.",
          "choices": ["Hai ảnh khác nhau vì P và Q có z khác nhau.", "Cùng ảnh (2,1); Q−P nằm trong hạt nhân.", "Cùng ảnh (2,1); Q−P không nằm trong hạt nhân."],
          "answer": 1
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Phép biến đổi tuyến tính"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Ánh xạ T: V → W được gọi là phép biến đổi tuyến tính nếu thỏa tính cộng và tính thuần nhất với mọi u,v ∈ V và mọi λ ∈ ℝ."
      },
      {
        "type": "formula",
        "text": "T(u + v) = T(u) + T(v),   T(λu) = λT(u)."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ trong bài giảng: T: ℝ² → ℝ³, T(x₁,x₂) = (x₁ − x₂, 2x₁, x₁ + x₂). Thay u + v và ku vào công thức để kiểm tra hai tính chất. Mọi ánh xạ v ↦ Av đều tuyến tính."
      },
      {
        "type": "subsection",
        "text": "2. Các phép biến hình thường gặp"
      },
      {
        "type": "paragraph",
        "text": "Phép quay ngược chiều kim đồng hồ góc α với tâm O là ánh xạ tuyến tính. Phép đối xứng qua tâm O là phép quay 180°. Phép tịnh tiến mô phỏng bằng cách thêm (t,0); với t khác 0, gốc bị dịch chuyển nên phép này không tuyến tính."
      },
      {
        "type": "formula",
        "text": "Rα(x,y) = (x cos α − y sin α, x sin α + y cos α). Với phép quay quanh O, Rα(0,0) = (0,0)."
      },
      {
        "type": "model"
      },
      {
        "type": "paragraph",
        "text": "Phép đối xứng qua đường thẳng qua O và tạo góc θ với trục Ox có ma trận [[cos 2θ, sin 2θ],[sin 2θ, −cos 2θ]]. Phép chiếu vuông góc xuống đường thẳng qua O theo hướng đơn vị u có ma trận uuᵀ."
      },
      {
        "type": "subsection",
        "text": "3. Tính chất"
      },
      {
        "type": "paragraph",
        "text": "T(0) = 0 và T(−v) = −T(v). Ảnh của một tổ hợp tuyến tính bằng tổ hợp tuyến tính tương ứng của các ảnh."
      },
      {
        "type": "formula",
        "text": "T(a₁v₁ + ⋯ + aₖvₖ) = a₁T(v₁) + ⋯ + aₖT(vₖ)."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ: T(1,0) = (1,2,3), T(1,2) = (−1,2,−3). Vì (3,4) = (1,0) + 2(1,2), ta có T(3,4) = (−1,6,−3). Véc tơ v = (−1,−3) có T(v) = (2,−2,6)."
      },
      {
        "type": "section",
        "text": "II. Ma trận của phép biến đổi tuyến tính"
      },
      {
        "type": "paragraph",
        "text": "Nếu E = (v₁,…,vₙ) là cơ sở của V thì tọa độ [v]ᴱ là cột hệ số của biểu diễn duy nhất v = x₁v₁ + ⋯ + xₙvₙ."
      },
      {
        "type": "paragraph",
        "text": "Với T: ℝⁿ → ℝᵐ, ma trận chính tắc A được lập bằng cách xếp T(e₁),…,T(eₙ) làm các cột, trong đó eᵢ thuộc cơ sở chuẩn."
      },
      {
        "type": "formula",
        "text": "A = [T(e₁) … T(eₙ)];   T(v) = Av."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ trong bài giảng: T(x₁,x₂,x₃) = (x₁ + x₂, x₂ − x₃). Lấy các ảnh của ba véc tơ chuẩn được A = [[1,1,0],[0,1,−1]]."
      },
      {
        "type": "section",
        "text": "III. Ma trận chuyển cơ sở"
      },
      {
        "type": "paragraph",
        "text": "Cho hai cơ sở E = (u₁,…,uₙ) và F = (v₁,…,vₙ). Ma trận chuyển tọa độ từ E sang F có các cột [uⱼ]ᶠ. Ma trận chuyển theo chiều ngược lại có các cột [vⱼ]ᴱ và là nghịch đảo của ma trận trước."
      },
      {
        "type": "formula",
        "text": "[x]ᶠ = P(F←E)[x]ᴱ;   P(E←F) = P(F←E)⁻¹."
      }
    ]
  },
  {
    "id": "course-13",
    "title": "Chéo hóa và giả nghịch đảo",
    "description": "Điều kiện chéo hóa, giả nghịch đảo Moore–Penrose và nghiệm chuẩn nhỏ nhất.",
    "aliases": [],
    "questions": [
      [
        "Công thức chéo hóa",
        "Nếu các cột của P là các vectơ riêng độc lập của A, với cùng thứ tự trị riêng trong D, liên hệ giữa A, P, D là gì?",
        "AP=PD, nên A=PDP⁻¹.",
        {
          "prompt": "Công thức biểu diễn A theo thứ tự cơ sở đã cho là gì?",
          "choices": ["A=P⁻¹DP", "A=PDP⁻¹", "A=PD"],
          "answer": 1
        }
      ],
      [
        "Giả nghịch đảo của ma trận khả nghịch",
        "Tìm A⁺ cho A=diag(2,−4).",
        "Với ma trận vuông khả nghịch, A⁺=A⁻¹=diag(1/2,−1/4).",
        {
          "prompt": "Giả nghịch đảo A⁺ là gì?",
          "choices": ["diag(1/2,1/4)", "diag(2,−4)", "diag(1/2,−1/4)"],
          "answer": 2
        }
      ],
      [
        "Giả nghịch đảo ma trận chéo suy biến",
        "Tìm A⁺ khi A=diag(3,0).",
        "Đảo phần tử chéo khác 0, giữ 0: A⁺=diag(1/3,0).",
        {
          "prompt": "Giả nghịch đảo của diag(3,0) là gì?",
          "choices": ["diag(1/3,0)", "diag(3,0)", "diag(1/3,1)"],
          "answer": 0
        }
      ],
      [
        "Lập P và D",
        "Chéo hóa [[2,1],[0,3]].",
        "Với λ=2 lấy (1,0); với λ=3 lấy (1,1). P=[[1,1],[0,1]], D=diag(2,3).",
        {
          "prompt": "Chọn P và D thỏa A=PDP⁻¹.",
          "choices": ["P=[[1,1],[0,1]], D=diag(2,3)", "P=[[1,1],[0,1]], D=diag(3,2)", "P=[[1,0],[1,1]], D=diag(2,3)"],
          "answer": 0
        }
      ],
      [
        "Giả nghịch đảo hàng đầy đủ hạng",
        "Cho A=[1,2]. Tìm A⁺ bằng Aᵀ(AAᵀ)⁻¹.",
        "AAᵀ=[5], nên A⁺=(1/5,2/5)ᵀ.",
        {
          "prompt": "Véc tơ cột A⁺ là gì?",
          "choices": ["(1/3,2/3)ᵀ", "(1/5,2/5)ᵀ", "(1,2)ᵀ"],
          "answer": 1
        }
      ],
      [
        "Tìm nghiệm chuẩn nhỏ nhất",
        "Dùng giả nghịch đảo để tìm nghiệm chuẩn Euclid nhỏ nhất của x+2y=10.",
        "Nhân A⁺ với 10 cho (2,4). Các nghiệm còn lại thêm t(−2,1), một hướng vuông góc nên chuẩn lớn hơn với t≠0.",
        {
          "prompt": "Nghiệm (x,y) có chuẩn nhỏ nhất là gì?",
          "choices": ["(0,5)", "(10,0)", "(2,4)"],
          "answer": 2
        }
      ],
      [
        "Xuất hiện trị riêng lặp",
        "A=[[3,1],[0,3]] có chéo hóa được trên ℝ chỉ vì đa thức đặc trưng tách hoàn toàn không?",
        "Không. Trị riêng 3 có bội đại số 2 nhưng E₃=span{(1,0)} có chiều 1. Thiếu vectơ riêng độc lập.",
        {
          "prompt": "A có chéo hóa được trên ℝ không?",
          "choices": ["Không; E₃ chỉ có chiều 1.", "Có; trị riêng 3 có bội đại số 2.", "Có; A là ma trận tam giác trên."],
          "answer": 0
        }
      ],
      [
        "A⁺A có bằng I?",
        "A=diag(2,0). Tính AA⁺ và A⁺A. Kiểm tra AA⁺A.",
        "AA⁺=A⁺A=diag(1,0), là phép chiếu lên trục x. AA⁺A=A, dù tích AA⁺ không bằng I.",
        {
          "prompt": "Chọn đẳng thức đúng.",
          "choices": ["AA⁺=A⁺A=I₂ và AA⁺A=A.", "AA⁺=A⁺A=diag(0,1) và AA⁺A=O.", "AA⁺=A⁺A=diag(1,0) và AA⁺A=A."],
          "answer": 2
        }
      ],
      [
        "Chia tải giữa hai động cơ",
        "Hai động cơ cùng đóng góp một đơn vị lực trên mỗi đơn vị điều khiển. Cần x+y=10. Chọn (x,y) tối thiểu hóa x²+y².",
        "A=[1,1] có A⁺=(1/2,1/2)ᵀ. Nhân với 10 được (5,5) là nghiệm chuẩn nhỏ nhất.",
        {
          "prompt": "Cách chia tải tối thiểu hóa x²+y² là gì?",
          "choices": ["(5,5)", "(10,0)", "(4,6)"],
          "answer": 0
        }
      ],
      [
        "Tái tạo dữ liệu từ máy đo thiếu kênh",
        "Máy trả (2x,0), nhưng số đo là b=(8,3). Tìm ước lượng bình phương tối thiểu có chuẩn nhỏ nhất và phần dư.",
        "A=diag(2,0), A⁺=diag(1/2,0). x̂=(4,0), cho ảnh (8,0) và phần dư b−Ax̂=(0,3).",
        {
          "prompt": "Chọn nghiệm chuẩn nhỏ nhất và phần dư b−Ax̂.",
          "choices": ["x̂=(4,3), phần dư (0,3).", "x̂=(4,0), phần dư (0,3).", "x̂=(8,0), phần dư (0,3)."],
          "answer": 1
        }
      ]
    ],
    "content": [
      {
        "type": "section",
        "text": "I. Chéo hóa ma trận"
      },
      {
        "type": "subsection",
        "text": "1. Khái niệm"
      },
      {
        "type": "paragraph",
        "text": "Nếu A cỡ m × n có phân tích SVD A = UΣVᵀ, với U và V trực giao, ta có thể đưa A về ma trận đường chéo chữ nhật Σ bằng hai phép đổi cơ sở."
      },
      {
        "type": "formula",
        "text": "U⁻¹AV = Σ ⇔ UᵀAV = Σ."
      },
      {
        "type": "subsection",
        "text": "2. Ý nghĩa trong biểu diễn ánh xạ"
      },
      {
        "type": "paragraph",
        "text": "Cho T: ℝⁿ → ℝᵐ có ma trận chính tắc A. Lấy cơ sở E gồm các cột của V và cơ sở F gồm các cột của U. Khi đó [T(x)]ᶠ = Σ[x]ᴱ. Giá trị suy biến cho biết hệ số co giãn dọc theo những hướng riêng của AᵀA."
      },
      {
        "type": "section",
        "text": "II. Ma trận giả nghịch đảo"
      },
      {
        "type": "subsection",
        "text": "1. Định nghĩa"
      },
      {
        "type": "paragraph",
        "text": "Với A = UΣVᵀ, lập Σ⁺ bằng cách chuyển vị kích thước của Σ, thay mỗi giá trị suy biến dương σ bằng 1/σ và giữ các phần tử 0. Ma trận giả nghịch đảo A⁺ có kích thước n × m."
      },
      {
        "type": "formula",
        "text": "A⁺ = VΣ⁺Uᵀ."
      },
      {
        "type": "paragraph",
        "text": "Các điều kiện Moore–Penrose là AA⁺A = A, A⁺AA⁺ = A⁺, (AA⁺)ᵀ = AA⁺ và (A⁺A)ᵀ = A⁺A. Mọi ma trận đều có duy nhất một giả nghịch đảo."
      },
      {
        "type": "subsection",
        "text": "2. Tính chất"
      },
      {
        "type": "paragraph",
        "text": "Nếu A khả nghịch thì A⁺ = A⁻¹. Giả nghịch đảo của ma trận không là ma trận không với kích thước đảo lại. Khi k ≠ 0, (kA)⁺ = k⁻¹A⁺. Giả nghịch đảo của A⁺ là A. Phép chuyển vị và chuyển vị liên hợp giao hoán với phép lấy giả nghịch đảo."
      },
      {
        "type": "paragraph",
        "text": "AA⁺ và A⁺A lần lượt là ma trận chiếu vuông góc lên C(A) và C(Aᵀ). Trong các nghiệm bình phương tối thiểu của Ax = b, x⁺ = A⁺b có chuẩn Euclid nhỏ nhất."
      },
      {
        "type": "formula",
        "text": "Với A = diag(2,0): A⁺ = diag(1/2,0),   x⁺ = A⁺b = (b₁/2,0)ᵀ."
      },
      {
        "type": "model"
      },
      {
        "type": "subsection",
        "text": "3. Cách tìm giả nghịch đảo"
      },
      {
        "type": "paragraph",
        "text": "Nếu A hạng 1 và A = σuvᵀ với u,v có chuẩn 1 thì A⁺ = vuᵀ/σ."
      },
      {
        "type": "paragraph",
        "text": "Nếu A đủ hạng cột thì A⁺ = (AᵀA)⁻¹Aᵀ. Nếu A đủ hạng hàng thì A⁺ = Aᵀ(AAᵀ)⁻¹. Trường hợp các hàng hoặc các cột trực chuẩn, giả nghịch đảo bằng Aᵀ. Nếu A là ma trận chiếu vuông góc thì A⁺ = A."
      },
      {
        "type": "paragraph",
        "text": "Trong trường hợp tổng quát, tìm SVD rồi áp dụng A⁺ = VΣ⁺Uᵀ."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ trong bài giảng: Với A = [[1,2],[3,8]], det A = 2 nên A⁺ = A⁻¹ = [[8,−2],[−3,1]]/2."
      },
      {
        "type": "paragraph",
        "text": "Ví dụ hạng 1: Với A = [[1,2],[4,8]] = (1,4)ᵀ(1,2), ta có A⁺ = [[1,4],[2,8]]/85."
      }
    ]
  }
];
