/* Academic Lesson Enrichment for all 13 chapters of VectorSpace
   Preserves 100% of original study-data.js while providing structured:
   Objectives, Foundation, Definitions, Worked Examples + Geometric Intuition after formulas,
   Multiple tailored 2D models, Real-world IT/AI Applications, and Summary. */
(function (global) {
  'use strict';

  const ENRICHMENTS = {
    'course-1': {
      objectives: [
        'Biểu diễn tọa độ vectơ dạng hàng/cột và thực hiện thành thạo phép cộng, trừ, nhân vô hướng.',
        'Tính tích vô hướng, độ dài vectơ và góc giữa hai vectơ; nhận biết tính trực giao.',
        'Thực hiện phép toán trên ma trận (cộng, nhân ma trận, chuyển vị, nhân Hadamard) và hiểu ý nghĩa tổ hợp tuyến tính các cột.'
      ],
      foundation: 'Hệ trục tọa độ Descartes Oxy (2D) và Oxyz (3D), định lý Pytago, hàm lượng giác cơ bản cosin của góc.',
      definitions: [
        'Vectơ trong ℝⁿ là một bộ có thứ tự gồm n số thực v = (x₁, x₂, …, xₙ), biểu diễn hướng và độ lớn từ gốc O đến điểm cuối.',
        'Ma trận cỡ m × n là bảng số gồm m hàng và n cột, thường dùng để lưu dữ liệu bảng hoặc biểu diễn phép biến đổi tuyến tính.'
      ],
      formulaExamples: [
        {
          match: 'u + v',
          example: 'Cho u = (2, 3) và v = (4, 1). Khi đó: u + v = (2 + 4, 3 + 1) = (6, 4); u − v = (2 − 4, 3 − 1) = (−2, 2).',
          geometry: 'Đặt gốc v nối tiếp vào đầu u tạo đường chéo hình bình hành xuất phát từ gốc O tới điểm (6, 4).'
        },
        {
          match: 'ku =',
          example: 'Với u = (3, −2) và k = 2: 2u = (6, −4). Với k = −1: −u = (−3, 2).',
          geometry: 'Nhân với k > 0 giữ nguyên hướng và phóng đại độ dài k lần; k < 0 đảo ngược hướng vectơ qua gốc O.'
        },
        {
          match: 'Tích vô hướng',
          example: 'Cho u = (3, 4) và v = (−4, 3). Ta có u·v = 3·(−4) + 4·3 = 0 và ‖u‖ = √(3² + 4²) = 5.',
          geometry: 'Tích vô hướng bằng 0 chứng tỏ hai vectơ vuông góc (θ = 90°); ‖u‖ là khoảng cách Euclid từ gốc O đến điểm (3, 4).'
        },
        {
          match: 'cᵢⱼ =',
          example: 'Với A = [[1, 2], [0, 3]] và B = [[2, 1], [4, 0]]: c₁₁ = 1·2 + 2·4 = 10, c₁₂ = 1·1 + 2·0 = 1, c₂₁ = 0·2 + 3·4 = 12, c₂₂ = 0.',
          geometry: 'Mỗi cột của tích AB là tổ hợp tuyến tính các cột của A, mô tả việc áp dụng liên tiếp hai phép biến đổi.'
        },
        {
          match: '(Aᵀ)ᵀ',
          example: 'Cho A = [[1, 2, 3], [4, 5, 6]] (cỡ 2×3). Chuyển vị Aᵀ = [[1, 4], [2, 5], [3, 6]] (cỡ 3×2).',
          geometry: 'Chuyển vị lật ma trận qua đường chéo chính, hoán đổi vai trò hàng (mẫu dữ liệu) và cột (đặc trưng).'
        }
      ],
      models2d: ['vec_add', 'vec_sub', 'dot_angle'],
      applications: [
        'Trí tuệ nhân tạo & NLP: Biểu diễn từ ngữ/văn bản thành vector nhúng (Word Embeddings) và đo độ tương đồng bằng Cosine Similarity từ tích vô hướng.',
        'Đồ họa máy tính & Game 3D: Nhân ma trận 4×4 để dịch chuyển, xoay, phóng to vật thể theo từng khung hình (GPU matrix multiplication).'
      ],
      summary: [
        'Vectơ cộng/trừ theo từng tọa độ tương ứng; tích vô hướng liên hệ trực tiếp với góc giữa hai vectơ.',
        'Phép nhân ma trận AB chỉ xác định khi số cột của A bằng số hàng của B và nhìn chung không giao hoán (AB ≠ BA).',
        'Đường chiếu nét đứt giúp đọc trực tiếp tọa độ từng thành phần của vectơ trên các trục tọa độ.'
      ],
      hints: [
        'Cộng từng thành phần tương ứng: (u₁ + v₁, u₂ + v₂, u₃ + v₃).',
        'Tính u·v = u₁v₁ + u₂v₂ + u₃v₃. Hai vectơ khác 0 vuông góc khi tích vô hướng bằng 0.',
        'Đổi từng hàng của A thành từng cột của Aᵀ; ma trận cỡ m × n sau chuyển vị có cỡ n × m.',
        'Phần tử hàng i, cột j của AB bằng tích vô hướng hàng i của A với cột j của B.',
        'Dùng công thức cos θ = (u·v) / (‖u‖·‖v‖) rồi suy ra góc θ tương ứng.',
        'Viết AX = B theo từng hàng của X (chú ý hàng 2 của A là (1, 0) giúp đọc trực tiếp hàng 1 của X).',
        'Tính trực tiếp từng tích AB và BA theo thứ tự nhân, nhớ rằng phép nhân ma trận không giao hoán.',
        'Bất đẳng thức tam giác xảy ra dấu bằng ‖u + v‖ = ‖u‖ + ‖v‖ khi u và v cùng hướng (u = kv với k ≥ 0).',
        'Độ dời tổng là tổng hai vectơ u + v, còn khoảng cách thẳng tới gốc là độ dài Euclid ‖u + v‖.',
        'Nhân ma trận số lượng (2×3) với vectơ cột đơn giá (3×1) để ra tổng tiền của từng nhóm.'
      ]
    },

    'course-2': {
      objectives: [
        'Thiết lập ma trận hệ số và ma trận mở rộng [A | b] cho hệ phương trình tuyến tính.',
        'Áp dụng thành thạo thuật toán khử Gauss và Gauss–Jordan để giải hệ và tìm ma trận nghịch đảo A⁻¹.',
        'Phân loại 3 trạng thái nghiệm của hệ (duy nhất, vô số nghiệm, vô nghiệm) qua hình học.'
      ],
      foundation: 'Phép nhân ma trận với vectơ Ax = b và khái niệm hàng trụ trong ma trận bậc thang.',
      definitions: [
        'Hệ phương trình tuyến tính Ax = b là bài toán tìm vectơ ẩn x sao cho tổ hợp tuyến tính các cột của A tạo ra b.',
        'Ma trận vuông A khả nghịch nếu tồn tại A⁻¹ thỏa AA⁻¹ = A⁻¹A = I.'
      ],
      formulaExamples: [
        {
          match: 'Ax = b',
          example: 'Hệ x + y = 5, x − y = 1 viết thành [[1, 1], [1, −1]][x, y]ᵀ = [5, 1]ᵀ. Cộng hai hàng cho 2x = 6 ⇒ x = 3, y = 2.',
          geometry: 'Nghiệm (3, 2) chính là giao điểm duy nhất của hai đường thẳng x + y = 5 và x − y = 1 trên mặt phẳng Oxy.'
        },
        {
          match: 'A⁻¹',
          example: 'Với A = [[2, 1], [1, 1]], định thức ad − bc = 1 nên A⁻¹ = [[1, −1], [−1, 2]]. Kiểm tra: AA⁻¹ = I₂.',
          geometry: 'Ma trận nghịch đảo hoàn tác chính xác phép biến đổi hình học do A gây ra, đưa mọi điểm quay về vị trí ban đầu.'
        }
      ],
      models2d: ['system_2d', 'matrix_transform'],
      applications: [
        'Mạng lưới điện & Giao thông: Giải hệ phương trình Kirchhoff tìm cường độ dòng điện hoặc lưu lượng nút mạng.',
        'Đồ họa & Robotics: Tìm ma trận nghịch đảo để chuyển tọa độ từ khung camera ngược về tọa độ thế giới (Inverse Kinematics).'
      ],
      summary: [
        'Ba phép biến đổi sơ cấp trên hàng (đổi hàng, nhân hàng với số khác 0, cộng bội hàng) bảo toàn tập nghiệm.',
        'Khử Gauss đưa [A | I] → [I | A⁻¹] là phương pháp tổng quát để tìm nghịch đảo ma trận cấp bất kỳ.'
      ],
      hints: [
        'Cộng hoặc trừ hai phương trình để khử một ẩn trước rồi thế ngược tìm ẩn còn lại.',
        'Sắp xếp hệ số ẩn x, y vào hai cột đầu và vế phải vào cột cuối của ma trận mở rộng [A | b].',
        'Nghịch đảo của ma trận đường chéo có các phần tử khác 0 thu được bằng cách lấy nghịch đảo từng phần tử trên đường chéo.',
        'Khử hệ số cột 1 ở hàng 2 và hàng 3 về 0, tiếp tục đưa về dạng bậc thang rồi thế ngược từ dưới lên.',
        'Đặt [A | I] rồi biến đổi sơ cấp hàng để vế trái thành I; vế phải thu được chính là A⁻¹.',
        'Vì A khả nghịch, nhân hai vế phương trình AX = B từ bên trái với A⁻¹ để thu được X = A⁻¹B.',
        'Khử hàng 2 theo hàng 1 rồi xét giá trị tham số làm toàn bộ hàng hệ số bằng 0 (vô nghiệm hoặc vô số nghiệm).',
        'Kiểm tra xem hai hàng/cột có tỉ lệ nhau không (hoặc det(A) = 0); ma trận suy biến không có nghịch đảo.',
        'Đặt ẩn x, y là thể tích từng dung dịch, lập hệ gồm phương trình tổng thể tích và phương trình lượng chất tan.',
        'Đặt ẩn cho hai loại vé, lập hệ từ tổng số vé bán ra và tổng doanh thu.'
      ]
    },

    'course-3': {
      objectives: [
        'Tính định thức ma trận cấp 2, cấp 3 và ma trận cấp cao bằng khai triển Laplace hoặc khử Gauss.',
        'Vận dụng tính chất định thức của tích, chuyển vị, nghịch đảo và phép biến đổi hàng.',
        'Hiểu sâu bản chất hình học: |det(A)| là hệ số nhân diện tích (2D) và thể tích (3D).'
      ],
      foundation: 'Ma trận vuông, ma trận tam giác và các phép biến đổi sơ cấp trên hàng.',
      definitions: [
        'Định thức det(A) là một số thực gắn với mỗi ma trận vuông A, đặc trưng cho độ co giãn thể tích có hướng của phép biến đổi A.'
      ],
      formulaExamples: [
        {
          match: 'ad',
          example: 'Cho A = [[3, 1], [1, 2]]. Khi đó det(A) = 3·2 − 1·1 = 5 ≠ 0 nên A khả nghịch.',
          geometry: 'Hai cột (3, 1) và (1, 2) tạo nên hình bình hành có diện tích đúng bằng |5| = 5 đơn vị diện tích.'
        },
        {
          match: 'det(AB)',
          example: 'Nếu det(A) = 2 và det(B) = −3 thì det(AB) = 2·(−3) = −6 và det(A⁻¹) = 1/2.',
          geometry: 'Áp dụng liên tiếp B rồi A nhân diện tích/thể tích với tích hai hệ số giãn nở và lật hướng nếu tích mang dấu âm.'
        }
      ],
      models2d: ['det_area', 'matrix_transform'],
      applications: [
        'Tích phân bội & Học sâu (Normalizing Flows): Định thức Jacobian đo mật độ xác suất khi biến đổi không gian ngẫu nhiên.',
        'Hình học tính toán: Kiểm tra hướng quay (cùng/ngược chiều kim đồng hồ) và tính diện tích đa giác.'
      ],
      summary: [
        'Ma trận vuông A khả nghịch khi và chỉ khi det(A) ≠ 0.',
        'Đổi chỗ hai hàng làm đổi dấu định thức; định thức ma trận tam giác bằng tích các phần tử trên đường chéo chính.'
      ],
      hints: [
        'Áp dụng công thức định thức cấp 2: det([[a, b], [c, d]]) = ad − bc.',
        'Định thức của ma trận tam giác bằng tích tất cả các phần tử trên đường chéo chính.',
        'Mỗi lần hoán đổi vị trí hai hàng (hoặc hai cột), định thức sẽ đổi dấu một lần.',
        'Chọn hàng hoặc cột chứa nhiều số 0 nhất để khai triển Laplace theo công thức dấu (−1)^(i+j).',
        'Phép cộng bội một hàng vào hàng khác giữ nguyên định thức; đưa về dạng tam giác rồi nhân đường chéo.',
        'Ma trận vuông khả nghịch khi và chỉ khi định thức của nó khác 0 — giải phương trình det(A) = 0 để loại giá trị đó.',
        'Với ma trận vuông cấp n, det(kA) = kⁿ · det(A) (chú ý số mũ là cấp n của ma trận!).',
        'Dùng quy tắc det(AB) = det(A)·det(B) nhưng lưu ý det(A + B) nói chung không bằng det(A) + det(B).',
        'Diện tích hình sau biến đổi bằng diện tích ban đầu nhân với giá trị tuyệt đối |det(A)|.',
        'Thể tích khối hộp sinh bởi ba vectơ bằng giá trị tuyệt đối của định thức ma trận tạo từ ba vectơ đó.'
      ]
    },

    'course-4': {
      objectives: [
        'Kiểm tra một tập hợp có phải là không gian vectơ hay không gian con của ℝⁿ.',
        'Xác định không gian cột C(A) và hạt nhân N(A) của một ma trận.',
        'Phân biệt trực quan giữa không gian con (luôn chứa gốc O) và tập affine dịch chuyển khỏi gốc.'
      ],
      foundation: 'Phép cộng vectơ, nhân vô hướng và tập nghiệm của hệ phương trình thuần nhất Ax = 0.',
      definitions: [
        'Tập con W ≠ ∅ của V là không gian con nếu W chứa vectơ 0 và đóng kín với phép cộng vectơ và phép nhân vô hướng.'
      ],
      formulaExamples: [
        {
          match: 'u + v',
          example: 'Tập W = {(x, y) ∈ ℝ² | y = 2x} chứa (0, 0) và nếu y₁ = 2x₁, y₂ = 2x₂ thì (y₁ + y₂) = 2(x₁ + x₂) ⇒ W là không gian con.',
          geometry: 'Mọi đường thẳng đi qua gốc tọa độ O(0, 0) là không gian con 1 chiều; đường thẳng y = 2x + 1 không qua gốc nên không phải.'
        },
        {
          match: 'Ax = 0',
          example: 'Với A = [[1, −2]], hạt nhân N(A) = {t(2, 1) | t ∈ ℝ} là tập nghiệm hệ thuần nhất x − 2y = 0.',
          geometry: 'Hạt nhân N(A) là tập tất cả các vectơ bị phép biến đổi A ép sụp về đúng gốc tọa độ 0.'
        }
      ],
      models2d: ['subspace_2d', 'linear_comb'],
      applications: [
        'Nén dữ liệu & Học máy: Dữ liệu ảnh/âm thanh nhiều chiều thực chất nằm gần một không gian con có số chiều rất nhỏ (Manifold/Subspace).',
        'Mã hóa sửa lỗi (Linear Error-Correcting Codes): Tập mã hợp lệ chính là một không gian con tuyến tính.'
      ],
      summary: [
        'Điều kiện tiên quyết để kiểm tra nhanh: tập không chứa vectơ 0 thì chắc chắn không phải không gian con.',
        'Bốn không gian con cơ bản gắn với ma trận A gồm C(A), N(A), C(Aᵀ), N(Aᵀ).'
      ],
      hints: [
        'Thay tọa độ vectơ 0 vào điều kiện xác định tập hợp; nếu không thỏa mãn thì tập đó chắc chắn không phải không gian con.',
        'Lấy hai vectơ bất kỳ trong tập và kiểm tra xem tổng u + v và tích k·u có còn thỏa mãn phương trình ràng buộc hay không.',
        'Mọi không gian con phải đi qua gốc tọa độ; hãy kiểm tra xem hằng số tự do có bằng 0 không.',
        'Biểu diễn các biến phụ thuộc theo biến tự do rồi tách thành tổ hợp tuyến tính các vectơ hệ số.',
        'Vectơ thuộc giao U ∩ W phải đồng thời thỏa mãn cả hai hệ điều kiện của U và W.',
        'Kiểm tra xem tổng hai đa thức và tích với hằng số thực có vẫn giữ đúng điều kiện của tập đa thức hay không.',
        'Hợp của hai không gian con chứa vectơ 0 nhưng lấy một vectơ ở U cộng một vectơ ở W có thể rơi ra ngoài U ∪ W.',
        'Nếu hai đa thức cùng bậc đúng n có hệ số bậc cao nhất đối nhau, tổng của chúng sẽ bị giảm bậc (không còn bậc đúng n).',
        'Kiểm tra xem phương trình cân bằng có thuần nhất (vế phải bằng 0) hay không.',
        'Tập nghiệm thuần nhất quanh điểm cơ sở tạo không gian con khi độ lệch Δ thỏa mãn điều kiện tuyến tính đồng nhất.'
      ]
    },

    'course-5': {
      objectives: [
        'Xác định hạng của ma trận rank(A) bằng số phần tử trụ sau khử Gauss.',
        'Viết nghiệm tổng quát của hệ Ax = b dưới dạng x = xₚ + xₙ (nghiệm riêng + nghiệm thuần nhất).',
        'Vận dụng định lý Hạng – Số chiều hạt nhân: rank(A) + dim N(A) = n.'
      ],
      foundation: 'Dạng bậc thang rút gọn (RREF), biến trụ và biến tự do.',
      definitions: [
        'Hạng rank(A) là số hàng khác 0 trong dạng bậc thang (cũng bằng số cột độc lập tuyến tính tối đa của A).'
      ],
      formulaExamples: [
        {
          match: 'rank',
          example: 'Ma trận A = [[1, 2, 3], [2, 4, 6]] có hàng 2 = 2×hàng 1 nên chỉ có 1 trụ ⇒ rank(A) = 1, số biến tự do = 3 − 1 = 2.',
          geometry: 'Mặc dù A có 3 cột, tất cả các cột đều cùng phương nên ảnh của toàn không gian ℝ³ bị ép xuống một đường thẳng 1 chiều.'
        }
      ],
      models2d: ['linear_indep', 'system_2d'],
      applications: [
        'Hệ thống gợi ý (Recommender Systems – Netflix/Spotify): Ma trận đánh giá người dùng có hạng thấp (Low-rank Matrix Completion).',
        'Xử lý tín hiệu: Lọc nhiễu bằng cách xấp xỉ ma trận dữ liệu về hạng nhỏ hơn.'
      ],
      summary: [
        'rank(A) = số cột trụ = số hàng trụ; số biến tự do = n − rank(A).',
        'Nghiệm tổng quát của Ax = b là sự dịch chuyển không gian hạt nhân N(A) theo một nghiệm riêng xₚ.'
      ],
      hints: [
        'Trong ma trận bậc thang, đếm số hàng khác 0 (mỗi hàng khác 0 có đúng một phần tử trụ đầu tiên).',
        'Thay x = 0 vào hệ thuần nhất Ax = 0 để thấy nghiệm luôn tồn tại.',
        'Hệ Ax = b có nghiệm khi và chỉ khi rank(A) = rank([A | b]) (không xuất hiện hàng dạng [0 ... 0 | c ≠ 0]).',
        'Thực hiện khử Gauss đưa ma trận về dạng bậc thang rồi đếm số hàng khác 0.',
        'Nghiệm đầy đủ có dạng x = xₚ + xₙ, trong đó xₚ là một nghiệm riêng và xₙ là tổ hợp các nghiệm cơ bản của hệ thuần nhất.',
        'Áp dụng công thức: số biến tự do = tổng số ẩn n − rank(A).',
        'Đưa ma trận về dạng bậc thang theo tham số rồi xét giá trị tham số làm triệt tiêu phần tử trụ.',
        'Hạng không đơn giản bằng số phương trình; cần kiểm tra các phương trình có phụ thuộc tuyến tính vào nhau hay không.',
        'Cảm biến dư thừa xuất hiện khi hàng/cột đo của nó là tổ hợp tuyến tính của các cảm biến khác (số độc lập = rank).',
        'Viết phương trình bảo toàn lưu lượng tại từng nút mạng, tìm hạng và số biến tự do để xác định lưu lượng nhánh.'
      ]
    },

    'course-6': {
      objectives: [
        'Kiểm tra tính độc lập tuyến tính và phụ thuộc tuyến tính của một hệ vectơ.',
        'Tìm cơ sở và xác định số chiều dim(V) của không gian sinh, không gian cột và hạt nhân.',
        'Chuyển đổi tọa độ của một vectơ giữa các cơ sở khác nhau.'
      ],
      foundation: 'Tổ hợp tuyến tính, hệ phương trình thuần nhất và hạng ma trận.',
      definitions: [
        'Cơ sở của không gian vectơ V là một hệ vectơ vừa độc lập tuyến tính vừa sinh ra toàn bộ V. Số vectơ trong cơ sở là số chiều dim(V).'
      ],
      formulaExamples: [
        {
          match: 'c₁v₁',
          example: 'Với u = (1, 0) và v = (1, 1): giải c₁(1, 0) + c₂(1, 1) = (0, 0) cho c₂ = 0 và c₁ = 0 ⇒ {u, v} độc lập tuyến tính và là một cơ sở của ℝ².',
          geometry: 'Hai vectơ không cùng phương tạo thành lưới tọa độ nghiêng phủ kín toàn bộ mặt phẳng, mỗi điểm có đúng một cặp tọa độ (c₁, c₂).'
        }
      ],
      models2d: ['linear_comb', 'linear_indep'],
      applications: [
        'Nén ảnh JPEG / Xử lý âm thanh: Biểu diễn tín hiệu trên cơ sở trực giao Cosine (DCT) hoặc Wavelet thay vì cơ sở điểm ảnh.',
        'Đồ họa máy tính: Hệ tọa độ cục bộ (Local Space – Tangent/Bitangent/Normal) của vật thể 3D.'
      ],
      summary: [
        'Mọi cơ sở của cùng một không gian vectơ đều có cùng số phần tử bằng dim(V).',
        'Trong ℝⁿ, một hệ n vectơ lập thành cơ sở khi và chỉ khi ma trận lập từ chúng có định thức khác 0.'
      ],
      hints: [
        'Hai vectơ khác 0 độc lập tuyến tính khi chúng không tỉ lệ (không cùng phương).',
        'Số chiều dim(V) bằng số vectơ trong một cơ sở (hoặc số biến tự do khi viết dạng tham số).',
        'Trong cơ sở chính tắc, tọa độ của một vectơ chính là các thành phần tọa độ của nó.',
        'Xếp các vectơ thành cột của ma trận, khử Gauss rồi chọn các vectơ gốc ứng với các cột chứa phần tử trụ.',
        'Giải hệ phương trình c₁b₁ + c₂b₂ = v để tìm cặp tọa độ [v]_B = (c₁, c₂).',
        'Tìm tập nghiệm chung thỏa đồng thời điều kiện của cả hai không gian con rồi trích ra các vectơ sinh độc lập.',
        'Đủ n vectơ trong ℝⁿ chưa chắc là cơ sở; bắt buộc phải kiểm tra chúng có độc lập tuyến tính (det ≠ 0) hay không.',
        'Xét kỹ trường hợp tham số làm hai vectơ trùng phương hoặc suy biến về 0.',
        'Biểu diễn vị trí mục tiêu thành tổ hợp tuyến tính của hai vectơ chỉ phương thanh ray.',
        'Số kênh tối thiểu cần truyền bằng số chiều (hạng) của không gian sinh bởi các vectơ tín hiệu.'
      ]
    },

    'course-7': {
      objectives: [
        'Thiết lập đa thức đặc trưng det(A − λI) = 0 để tìm các giá trị riêng λ.',
        'Giải hệ thuần nhất (A − λI)v = 0 để tìm không gian riêng và vectơ riêng tương ứng.',
        'Hiểu ý nghĩa hình học của phương bất biến và hệ số phóng đại λ.'
      ],
      foundation: 'Định thức ma trận vuông và giải hệ phương trình tuyến tính thuần nhất.',
      definitions: [
        'Vectơ v ≠ 0 là vectơ riêng của ma trận vuông A ứng với trị riêng λ nếu Av = λv.'
      ],
      formulaExamples: [
        {
          match: 'Av = λv',
          example: 'Với A = [[2, 0], [0, 3]] và v = (1, 0): Av = (2, 0) = 2·v ⇒ λ₁ = 2 là trị riêng, v = (1, 0) là vectơ riêng.',
          geometry: 'Sau khi nhân với A, vectơ riêng v không bị xoay lệch phương mà chỉ co giãn độ dài theo đúng hệ số λ.'
        },
        {
          match: 'det(A − λI)',
          example: 'Với A = [[4, 1], [2, 3]]: det([[4−λ, 1], [2, 3−λ]]) = λ² − 7λ + 10 = (λ − 5)(λ − 2) = 0 ⇒ λ₁ = 5, λ₂ = 2.',
          geometry: 'Trị riêng là các nghiệm đặc trưng giúp dự đoán trạng thái dài hạn khi áp dụng ma trận A lặp lại nhiều lần (Aᵏ).'
        }
      ],
      models2d: ['eigen_2d', 'matrix_transform'],
      applications: [
        'Thuật toán Google PageRank: Xếp hạng trang web chính là tìm vectơ riêng ứng với trị riêng λ = 1 của ma trận chuyển Markov.',
        'Phân tích thành phần chính (PCA): Tìm hướng có phương sai lớn nhất của dữ liệu AI bằng trị riêng lớn nhất.'
      ],
      summary: [
        'Tổng các trị riêng bằng vết tr(A); tích các trị riêng bằng định thức det(A).',
        'Các vectơ riêng ứng với các trị riêng phân biệt luôn độc lập tuyến tính.'
      ],
      hints: [
        'Với ma trận đường chéo hoặc ma trận tam giác, các giá trị riêng nằm ngay trên đường chéo chính.',
        'Tính trực tiếp Av và kiểm tra xem Av có bằng một hằng số λ nhân với v (và v ≠ 0) hay không.',
        'Thiết lập phương trình đặc trưng det(A − λI) = 0 bằng cách trừ λ trên đường chéo chính rồi tính định thức.',
        'Thay trị riêng λ vào hệ thuần nhất (A − λI)v = 0 và tìm cơ sở không gian nghiệm (hạt nhân).',
        'Nếu Av = λv thì lặp lại k lần ta có ngay Aᵏv = λᵏv mà không cần tính Aᵏ.',
        'Biểu diễn ma trận A từ điều kiện Av₁ = λ₁v₁ và Av₂ = λ₂v₂ (hoặc A = SΛS⁻¹).',
        'Trị riêng λ = 0 hoàn toàn hợp lệ (xảy ra khi ma trận suy biến det(A) = 0); chỉ vectơ riêng mới bắt buộc v ≠ 0.',
        'Khi trị riêng có bội đại số > 1, cần giải (A − λI)v = 0 để đếm xem bội hình học (số vectơ riêng độc lập) bằng mấy.',
        'Trạng thái dừng/ổn định thỏa Ax = x — tức x là vectơ riêng ứng với trị riêng λ = 1 (chuẩn hóa tổng bằng 1).',
        'Xét độ lớn |λ| của các trị riêng: |λ| < 1 suy giảm về 0, |λ| > 1 tăng phân kỳ, λ < 0 đổi dấu dao động.'
      ]
    },

    'course-8': {
      objectives: [
        'Kiểm tra tính trực giao của hai vectơ, tập trực giao, tập trực chuẩn và ma trận trực giao Q.',
        'Thực hiện quy trình trực giao hóa Gram–Schmidt và phân tích ma trận QR.',
        'Hiểu tính bảo toàn độ dài và góc của phép biến đổi trực giao.'
      ],
      foundation: 'Tích vô hướng, chuẩn vectơ và không gian con.',
      definitions: [
        'Hai vectơ u, v trực giao nếu uᵀv = 0. Ma trận vuông Q là trực giao nếu QᵀQ = I (tức Q⁻¹ = Qᵀ).'
      ],
      formulaExamples: [
        {
          match: 'q₁',
          example: 'Cho a₁ = (3, 4), a₂ = (1, 0). Chuẩn hóa q₁ = (0.6, 0.8). Trừ phần chiếu: v₂ = a₂ − (a₂·q₁)q₁ = (0.64, −0.48), chuẩn hóa được q₂ = (0.8, −0.6).',
          geometry: 'Gram–Schmidt giữ nguyên hướng vectơ đầu, tách bỏ thành phần song song để dựng trục vuông góc hoàn hảo thứ hai.'
        }
      ],
      models2d: ['orthogonal_proj', 'dot_angle'],
      applications: [
        'Phân tích QR trong thư viện khoa học (NumPy/MATLAB): Giải hệ phương trình ổn định số cao hơn khử Gauss thuần túy.',
        'Truyền thông không dây (OFDM / 5G): Các sóng mang trực giao giúp truyền dữ liệu song song mà không nhiễu lẫn nhau.'
      ],
      summary: [
        'Với ma trận trực giao Q: ‖Qx‖ = ‖x‖ và Q⁻¹ = Qᵀ (tìm nghịch đảo chỉ cần chuyển vị!).',
        'Phân tích A = QR tách ma trận cột độc lập thành phần trực chuẩn Q và phần tam giác trên R.'
      ],
      hints: [
        'Tính tổng tích từng cặp tọa độ u·v; hai vectơ trực giao khi u·v = 0.',
        'Chia vectơ cho độ dài Euclid của nó: û = u / ‖u‖ để được vectơ đơn vị có chuẩn bằng 1.',
        'Đặt v = (x, y) vuông góc với vectơ chỉ phương u của đường thẳng thông qua phương trình u·v = 0.',
        'Phần bù trực giao W⊥ gồm mọi vectơ vuông góc với tất cả các vectơ sinh của W.',
        'Giữ q₁ cùng phương a₁, rồi trừ phần chiếu của a₂ lên q₁: v₂ = a₂ − ((a₂·q₁)/(q₁·q₁))q₁.',
        'Phần bù trực giao của không gian cột C(A) chính là hạt nhân trái N(Aᵀ) (giải Aᵀy = 0).',
        'Một tập các vectơ khác 0 đôi một trực giao luôn độc lập tuyến tính.',
        'Trực giao chỉ đòi hỏi đôi một vuông góc; trực chuẩn đòi hỏi thêm mỗi vectơ phải có độ dài đúng bằng 1.',
        'Thành phần chuyển động theo trục cảm biến đơn vị û bằng tích vô hướng d · û.',
        'Phân tích tín hiệu thành hai thành phần vuông góc theo cơ sở trực chuẩn: s = (s·q₁)q₁ + (s·q₂)q₂.'
      ]
    },

    'course-9': {
      objectives: [
        'Tính hình chiếu vuông góc của vectơ lên đường thẳng và không gian con qua ma trận chiếu P.',
        'Thiết lập và giải phương trình chuẩn AᵀAx̂ = Aᵀb cho bài toán bình phương tối thiểu.',
        'Ứng dụng tìm đường thẳng hồi quy tuyến tính khớp nhất với bộ dữ liệu thực nghiệm.'
      ],
      foundation: 'Tính trực giao, không gian cột C(A) và ma trận chuyển vị.',
      definitions: [
        'Nghiệm bình phương tối thiểu x̂ là vectơ tối thiểu hóa khoảng cách bình phương ‖Ax − b‖² khi hệ Ax = b vô nghiệm.'
      ],
      formulaExamples: [
        {
          match: 'AᵀA',
          example: 'Chiếu b = (2, 4) lên u = (1, 1): x̂ = (uᵀb)/(uᵀu) = 6/2 = 3, hình chiếu p = 3(1, 1) = (3, 3), sai số e = b − p = (−1, 1) ⊥ u.',
          geometry: 'Điểm p = (3, 3) là điểm nằm trên đường thẳng y = x có khoảng cách ngắn nhất đến điểm b = (2, 4).'
        }
      ],
      models2d: ['orthogonal_proj', 'least_squares_2d'],
      applications: [
        'Học máy (Linear Regression): Huấn luyện mô hình dự báo giá nhà, doanh thu bằng phương trình chuẩn bình phương tối thiểu.',
        'Định vị GPS & Radar: Ước lượng vị trí tối ưu từ nhiều phép đo vệ tinh có nhiễu.'
      ],
      summary: [
        'Sai số e = b − Ax̂ luôn vuông góc với toàn bộ không gian cột C(A), suy ra Aᵀ(b − Ax̂) = 0.',
        'Ma trận chiếu thỏa P² = P và Pᵀ = P.'
      ],
      hints: [
        'Chiếu vuông góc lên một trục tọa độ giữ nguyên thành phần trên trục đó và đặt các tọa độ còn lại bằng 0.',
        'Dùng công thức hình chiếu lên đường qua gốc sinh bởi a: p = ((aᵀb)/(aᵀa)) · a.',
        'Sai số e = b − p luôn vuông góc với không gian chiếu (kiểm tra e · a = 0).',
        'Ma trận chiếu lên đường thẳng sinh bởi cột a là P = (a aᵀ) / (aᵀ a).',
        'Nhân hai vế hệ Ax = b từ bên trái với Aᵀ để lập phương trình chuẩn AᵀAx̂ = Aᵀb.',
        'Giải phương trình chuẩn AᵀAx̂ = Aᵀb để tìm nghiệm bình phương tối thiểu x̂.',
        'Chú ý mẫu số trong công thức chiếu là bình phương độ dài aᵀa = ‖a‖², không phải ‖a‖.',
        'Khi các cột của A phụ thuộc tuyến tính có thể có nhiều nghiệm x̂, nhưng hình chiếu p = Ax̂ lên C(A) luôn duy nhất.',
        'Lập ma trận thiết kế A cho mô hình đường thẳng y = c₀ + c₁x rồi giải phương trình chuẩn AᵀAx̂ = Aᵀy.',
        'Nghiệm bình phương tối thiểu của hệ x = b₁, x = b₂, …, x = bₙ chính là trung bình cộng các giá trị đo.'
      ]
    },

    'course-10': {
      objectives: [
        'Áp dụng Định lý Phổ cho ma trận đối xứng thực: A = QΛQᵀ với trị riêng thực và vectơ riêng trực giao.',
        'Viết dạng toàn phương q(x) = xᵀAx và kiểm tra tính xác định dương qua 4 tiêu chuẩn tương đương.',
        'Nhận biết hình dáng bề mặt dạng toàn phương (bát lồi, máng, yên ngựa).'
      ],
      foundation: 'Trị riêng, ma trận trực giao và định thức con chính.',
      definitions: [
        'Ma trận đối xứng A xác định dương nếu xᵀAx > 0 với mọi x ≠ 0 (tương đương mọi trị riêng λᵢ > 0 hoặc mọi định thức con chính đầu dương).'
      ],
      formulaExamples: [
        {
          match: 'xᵀAx',
          example: 'Với A = [[2, 1], [1, 2]]: q(x, y) = 2x² + 2xy + 2y². Định thức con chính Δ₁ = 2 > 0, Δ₂ = 4 − 1 = 3 > 0 ⇒ A xác định dương.',
          geometry: 'Mặt z = q(x, y) là một chiếc bát lồi mở lên trên có duy nhất một cực tiểu toàn cục tại gốc O(0, 0).'
        }
      ],
      models2d: ['eigen_2d', 'det_area'],
      applications: [
        'Tối ưu hóa trong AI (Gradient Descent & Ma trận Hessian): Kiểm tra điểm cực tiểu địa phương của hàm mất mát.',
        'Thống kê đa biến: Ma trận hiệp phương sai (Covariance Matrix) luôn đối xứng nửa xác định dương.'
      ],
      summary: [
        'Mọi ma trận đối xứng thực đều chéo hóa trực giao được với tất cả trị riêng là số thực.',
        'Tính xác định dương là chìa khóa cho tối ưu lồi và phân tích Cholesky A = LLᵀ.'
      ],
      hints: [
        'Kiểm tra xem ma trận có thỏa Aᵀ = A (tức aᵢⱼ = aⱼᵢ với mọi cặp phần tử đối xứng qua đường chéo chính) không.',
        'Ma trận đối xứng xác định dương khi và chỉ khi mọi trị riêng của nó đều dương thực sự (λᵢ > 0).',
        'Chuẩn Euclid của vectơ bằng căn bậc hai tổng bình phương tất cả các tọa độ.',
        'Tính các định thức con chính dẫn đầu Δ₁ = a₁₁, Δ₂ = det(khối 2×2 góc trên trái)...; tất cả > 0 thì xác định dương.',
        'Tìm các trị riêng thực và chuẩn hóa các vectơ riêng trực giao lập thành ma trận Q sao cho A = QΛQᵀ.',
        'Chuẩn Frobenius ‖A‖_F bằng căn bậc hai tổng bình phương tất cả các phần tử aᵢⱼ của ma trận.',
        'Chú ý: det(A) > 0 chưa đủ kết luận xác định dương (ví dụ ma trận −I₂ có det = 1 > 0 nhưng xác định âm!).',
        'Xác định dương yêu cầu xᵀAx > 0 với mọi x ≠ 0 (mọi λ > 0); nửa xác định dương cho phép λ = 0.',
        'Năng lượng đàn hồi U = ½ xᵀKx luôn dương với mọi dịch chuyển khác 0 khi ma trận độ cứng K xác định dương.',
        'Ma trận hiệp phương sai luôn có dạng XᵀX (hoặc tỉ lệ với nó) nên luôn đối xứng và nửa xác định dương.'
      ]
    },

    'course-11': {
      objectives: [
        'Hiểu quan hệ đồng dạng B = M⁻¹AM và các bất biến (định thức, vết, hạng, trị riêng).',
        'Hiểu cấu trúc phân tích giá trị suy biến SVD: A = UΣVᵀ áp dụng cho MỌI ma trận chữ nhật m × n.',
        'Liên hệ các giá trị suy biến σᵢ với bán trục elip và xấp xỉ hạng thấp.'
      ],
      foundation: 'Ma trận đối xứng AᵀA, ma trận trực giao và trị riêng.',
      definitions: [
        'Phân tích SVD biểu diễn mọi ma trận A cỡ m × n dưới dạng A = UΣVᵀ, với U, V trực giao và Σ chứa các giá trị suy biến σ₁ ≥ σ₂ ≥ … ≥ 0.'
      ],
      formulaExamples: [
        {
          match: 'UΣVᵀ',
          example: 'Với A = [[2, 0], [0, 0.5]]: U = I, V = I, σ₁ = 2, σ₂ = 0.5. Đường tròn đơn vị biến thành elip có bán trục dài 2 và bán trục ngắn 0.5.',
          geometry: 'SVD phân rã mọi phép biến đổi tuyến tính thành 3 bước trực quan: Xoay (Vᵀ) → Co giãn theo trục vuông góc (Σ) → Xoay lần nữa (U).'
        }
      ],
      models2d: ['svd_ellipse', 'matrix_transform'],
      applications: [
        'Nén ảnh số & Giảm chiều dữ liệu (PCA/Truncated SVD): Chỉ cần giữ lại k giá trị suy biến lớn nhất để tái tạo ảnh sắc nét với dung lượng nhỏ.',
        'NLP (Latent Semantic Analysis): Trích xuất chủ đề ẩn từ ma trận văn bản – từ khóa.'
      ],
      summary: [
        'Hai ma trận đồng dạng có cùng trị riêng, định thức, vết và hạng.',
        'SVD là công cụ phân tích ma trận tổng quát nhất trong Khoa học Dữ liệu và Trí tuệ nhân tạo.'
      ],
      hints: [
        'Hai ma trận A, B đồng dạng nếu tồn tại ma trận khả nghịch M sao cho B = M⁻¹AM; chúng có cùng trị riêng, vết và định thức.',
        'Với ma trận đường chéo, các giá trị suy biến là trị tuyệt đối các phần tử đường chéo xếp theo thứ tự giảm dần.',
        'Số giá trị suy biến dương (σᵢ > 0) luôn bằng đúng hạng rank(A) của ma trận.',
        'Hoán đổi thứ tự hai vectơ cơ sở tương ứng với việc đổi đồng thời hai hàng và hai cột qua ma trận hoán vị P.',
        'Ma trận hạng 1 dạng uvᵀ chỉ có đúng một giá trị suy biến dương bằng ‖u‖ · ‖v‖.',
        'Tách khối Jordan J = λI + N với N lũy linh (N² = 0 cho khối cấp 2) rồi dùng khai triển nhị thức Newton.',
        'Hai ma trận có cùng trị riêng nhưng khác số vectơ riêng độc lập (bội hình học) sẽ không đồng dạng.',
        'Giá trị suy biến σᵢ = √λᵢ(AᵀA) luôn là số thực không âm (σᵢ ≥ 0), không bao giờ âm.',
        'Xấp xỉ hạng k tốt nhất giữ lại k thành phần σ₁u₁v₁ᵀ + … + σₖuₖvₖᵀ tương ứng với k giá trị suy biến lớn nhất.',
        'Hướng tín hiệu mạnh nhất ứng với vectơ suy biến phải v₁ của giá trị suy biến lớn nhất σ₁.'
      ]
    },

    'course-12': {
      objectives: [
        'Kiểm tra tính tuyến tính của một ánh xạ T: V → W qua hai tiên đề cộng và nhân vô hướng.',
        'Lập ma trận biểu diễn của phép biến đổi tuyến tính theo cơ sở đã cho (các cột là ảnh của cơ sở).',
        'Phân biệt phép biến đổi tuyến tính (luôn giữ cố định gốc T(0) = 0) với phép biến đổi affine.'
      ],
      foundation: 'Cơ sở, tọa độ theo cơ sở và phép nhân ma trận.',
      definitions: [
        'Ánh xạ T: V → W là tuyến tính nếu T(u + v) = T(u) + T(v) và T(cu) = cT(u) với mọi u, v ∈ V, c ∈ ℝ.'
      ],
      formulaExamples: [
        {
          match: 'T(u + v)',
          example: 'Phép quay góc 90° ngược chiều kim đồng hồ: T(1, 0) = (0, 1), T(0, 1) = (−1, 0) ⇒ ma trận biểu diễn R₉₀ = [[0, −1], [1, 0]].',
          geometry: 'Phép biến đổi tuyến tính luôn giữ nguyên gốc tọa độ và biến các đường thẳng song song cách đều thành các đường thẳng song song cách đều.'
        }
      ],
      models2d: ['matrix_transform', 'subspace_2d'],
      applications: [
        'Mạng nơ-ron sâu (Deep Learning): Mỗi tầng tuyến tính y = Wx + b kết hợp phép biến đổi tuyến tính Wx với dịch chuyển affine + b.',
        'Đồ họa máy tính 2D/3D: Xoay, co giãn, phản xạ, biến dạng (shear) và phép chiếu phối cảnh.'
      ],
      summary: [
        'Biết ảnh của các vectơ cơ sở là xác định hoàn toàn ánh xạ tuyến tính trên toàn không gian.',
        'Hợp của hai phép biến đổi tuyến tính tương ứng với phép nhân hai ma trận biểu diễn của chúng.'
      ],
      hints: [
        'Kiểm tra điều kiện cần T(0) = 0 trước, sau đó kiểm tra T(u + v) = T(u) + T(v) và T(cu) = cT(u).',
        'Tính ảnh của một vectơ bằng cách nhân ma trận biểu diễn A với vectơ cột x (hoặc thế trực tiếp vào công thức T).',
        'Cột thứ j của ma trận biểu diễn chính là ảnh T(eⱼ) của vectơ cơ sở thứ j.',
        'Hạt nhân ker(T) là nghiệm của T(x) = 0; ảnh Im(T) là không gian cột sinh bởi các cột của ma trận biểu diễn.',
        'Áp dụng T₁ trước rồi T₂ sau tương ứng với tích ma trận A₂ · A₁ (chú ý thứ tự nhân từ phải sang trái).',
        'Dùng công thức đổi cơ sở [T]_B = P⁻¹ A P với P là ma trận chuyển cơ sở.',
        'Phép tịnh tiến T(x) = x + b (b ≠ 0) biến 0 thành b ≠ 0 nên là phép biến đổi affine, không phải tuyến tính.',
        'Ánh xạ tuyến tính T: ℝⁿ → ℝᵐ có ma trận biểu diễn cỡ m × n (số cột bằng số chiều miền nguồn n).',
        'Viết ảnh của hai vectơ trục đơn vị (1, 0) và (0, 1) sau phép xoay/đổi trục để lập hai cột của ma trận.',
        'Chiếu bóng theo phương trục z xuống mặt phẳng Oxy đặt tọa độ z về 0 và giữ nguyên x, y.'
      ]
    },

    'course-13': {
      objectives: [
        'Kiểm tra điều kiện chéo hóa A = SΛS⁻¹ và ứng dụng tính nhanh lũy thừa ma trận Aᵏ = SΛᵏS⁻¹.',
        'Tính giả nghịch đảo Moore–Penrose A⁺ thông qua phân tích SVD: A⁺ = VΣ⁺Uᵀ.',
        'Tìm nghiệm bình phương tối thiểu có chuẩn nhỏ nhất x⁺ = A⁺b.'
      ],
      foundation: 'Trị riêng, vectơ riêng độc lập tuyến tính và phân tích SVD.',
      definitions: [
        'Giả nghịch đảo A⁺ tổng quát hóa khái niệm ma trận nghịch đảo cho cả ma trận chữ nhật và ma trận vuông suy biến.'
      ],
      formulaExamples: [
        {
          match: 'SΛS⁻¹',
          example: 'Nếu A = S·diag(2, 0.5)·S⁻¹ thì A¹⁰ = S·diag(2¹⁰, 0.5¹⁰)·S⁻¹ = S·diag(1024, 1/1024)·S⁻¹ mà không cần nhân 10 lần!',
          geometry: 'Chuyển sang cơ sở vectơ riêng biến phép nhân ma trận phức tạp thành phép co giãn độc lập dọc theo từng trục.'
        },
        {
          match: 'A⁺',
          example: 'Với ma trận suy biến A = diag(2, 0), giả nghịch đảo là A⁺ = diag(1/2, 0). Nghiệm chuẩn nhỏ nhất của Ax = (4, 3) là x⁺ = (2, 0).',
          geometry: 'Trong số vô số nghiệm cùng đạt sai số nhỏ nhất, x⁺ = A⁺b là điểm nằm gần gốc tọa độ O nhất.'
        }
      ],
      models2d: ['svd_ellipse', 'orthogonal_proj'],
      applications: [
        'Chuỗi Markov & Hệ động lực: Dự báo trạng thái dài hạn xₖ = Aᵏx₀ nhanh chóng qua chéo hóa.',
        'Robotics & Học máy (Ridge / Min-Norm Solutions): Giải bài toán ngược thừa ẩn bằng giả nghịch đảo Moore–Penrose.'
      ],
      summary: [
        'Ma trận cấp n chéo hóa được khi và chỉ khi có đủ n vectơ riêng độc lập tuyến tính.',
        'Giả nghịch đảo A⁺ luôn tồn tại và duy nhất cho mọi ma trận cỡ m × n.'
      ],
      hints: [
        'Chéo hóa ma trận vuông A có dạng A = P D P⁻¹ với các cột của P là vectơ riêng độc lập và D chứa các trị riêng tương ứng.',
        'Khi ma trận vuông A khả nghịch, giả nghịch đảo Moore–Penrose A⁺ trùng khớp hoàn toàn với nghịch đảo thường A⁻¹.',
        'Với ma trận đường chéo, lấy nghịch đảo 1/dᵢ cho mọi phần tử chéo khác 0 và giữ nguyên 0 cho phần tử bằng 0.',
        'Tìm các trị riêng đặt lên đường chéo D và đặt các vectơ riêng tương ứng vào đúng thứ tự cột trong P.',
        'Với ma trận cỡ m × n có hạng hàng đầy đủ (m < n, AAᵀ khả nghịch), dùng công thức A⁺ = Aᵀ(AAᵀ)⁻¹.',
        'Nghiệm bình phương tối thiểu có chuẩn nhỏ nhất được cho trực tiếp bởi công thức x⁺ = A⁺b.',
        'Khi có trị riêng lặp, kiểm tra bội hình học (dim ker(A − λI)) có bằng bội đại số không để kết luận có chéo hóa được không.',
        'Tích A⁺A là ma trận chiếu vuông góc lên không gian hàng của A; nó chỉ bằng I khi các cột của A độc lập tuyến tính.',
        'Tìm nghiệm chuẩn nhỏ nhất x⁺ = A⁺b để phân bổ tải tối ưu (tổng bình phương công suất nhỏ nhất) giữa hai động cơ.',
        'Áp dụng giả nghịch đảo A⁺ cho hệ thiếu phương trình để tìm lời giải tái tạo có chuẩn nhỏ nhất.'
      ]
    }
  };

  global.VSStudyEnrichment = ENRICHMENTS;
})(window);
