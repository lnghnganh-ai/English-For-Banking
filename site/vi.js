/* Bản dịch / giải nghĩa tiếng Việt, hiện bên dưới kết quả sau khi nộp bài.
   Mỗi khối "## khóa" có các dòng theo ĐÚNG thứ tự câu trong data.js (một dòng một câu).
   Đoạn văn dài: các đoạn nối bằng " ¶ ". Matching: "câu hỏi || câu trả lời". */
const VI_RAW = {};

/* Câu ví dụ của 234 từ vựng (theo thứ tự trong VOC_RAW) */
VI_RAW.voc = `
## t1
Trong cặp EUR/USD, đô la Mỹ là đồng tiền định giá.
Trong cặp EUR/USD, đồng euro là đồng tiền yết giá (đồng tiền cơ sở).
Giá mua là tỷ giá mà nhà giao dịch mua vào đồng tiền yết giá.
Giá bán luôn cao hơn giá mua một chút.
Chênh lệch giá là phần lời của nhà giao dịch giữa giá mua và giá bán.
Tôi muốn đổi tiền mặt.
Vui lòng đếm lại tiền thối trước khi rời quầy.
Cô ấy trả tiền thuê nhà bằng séc.
Khách du lịch thường mua ngoại tệ trước chuyến đi.
Mark cần đổi won Hàn Quốc sang đô la Mỹ.
Anh/chị có thể kiểm tra số dư tài khoản giúp tôi được không?
Tỷ giá hối đoái thay đổi mỗi ngày.
Tỷ giá giao ngay áp dụng cho giao dịch thanh toán trong vòng hai ngày làm việc.
Người lao động xa quê dùng dịch vụ chuyển kiều hối để gửi tiền về nhà.
## t3
Vui lòng nộp tờ séc trước khi chi nhánh đóng cửa hôm nay.
Hãy điền phiếu gửi tiền trước khi đưa tiền mặt cho giao dịch viên.
Khách hàng mới phải điền đơn mở tài khoản.
Tôi đưa phiếu rút tiền đã điền cho giao dịch viên ngân hàng.
Sao kê tài khoản hằng tháng liệt kê mọi khoản gửi và rút tiền.
Vui lòng giữ kỹ biên lai giao dịch này để lưu hồ sơ.
Kế toán phải lập bảng cân đối kế toán vào cuối năm tài chính.
Người bán yêu cầu thanh toán chiếc xe bằng séc ngân hàng (séc thủ quỹ).
Hãy ghi lại mọi tờ séc bạn viết vào sổ theo dõi séc.
Tài khoản tiết kiệm giúp bạn nhận tiền lãi trên số tiền của mình.
Bảo hiểm tiền gửi bảo vệ những người gửi tiền nhỏ.
Ngân hàng trung ương đã tăng lãi suất để kiềm chế lạm phát.
Tiền của bạn sinh lãi khi gửi có kỳ hạn.
Số dư tối thiểu của tài khoản này là một trăm đô la.
Anh ấy đặt một cuốn sổ séc mới từ ngân hàng.
Khách hàng yêu cầu thay thẻ ghi nợ bị hỏng.
Bạn có thể nhận lương qua hình thức chuyển khoản trực tiếp.
Tài khoản này yêu cầu số dư bình quân 500 đô la.
Ngân hàng có thể lập lệnh chi định kỳ để trả tiền thuê nhà cho cô ấy hằng tháng.
Nếu số tiền mỗi tháng khác nhau, ngân hàng có thể dùng lệnh ghi nợ trực tiếp (trích nợ tự động).
Lương hưu của bà ấy được trả vào tài khoản vãng lai.
Tài khoản vãng lai được dùng cho các khoản thanh toán và giao dịch hằng ngày.
Jimmy đã chuyển sang một ngân hàng không thu phí duy trì tài khoản.
Kiểm tra số dư và chuyển tiền là các giao dịch ngân hàng.
## t4
Ngân hàng thu phí cao khi thấu chi nhiều lần.
Ngân hàng trả lại tờ séc vì tài khoản không đủ tiền.
Tờ séc bị trả về vì tài khoản không có đủ tiền.
Khoản thanh toán của anh ấy thất bại vì không đủ số dư (NSF).
Cô ấy vay tiêu dùng cá nhân để trả học phí.
Anh/chị có thể giúp tôi làm hồ sơ vay mua ô tô không?
Khoản vay có kỳ hạn năm năm.
Ngân hàng thu phí phạt trả nợ trước hạn nếu bạn tất toán khoản vay sớm.
Người vay phải trả lại tiền gốc vào cuối kỳ hạn.
Ngân hàng đã duyệt khoản vay thế chấp để cô ấy mua nhà.
Khách hàng cần trả trước 20% giá trị căn nhà.
Người mua phải trả chi phí hoàn tất giao dịch trước khi mua nhà.
Ngân hàng cung cấp tài chính cho những người mua nhà đủ điều kiện.
Bên cho vay cung cấp tiền cho người vay.
Người vay phải trả các khoản vay hằng tháng đúng hạn.
Anh ấy vay 5.000 đô la và trả lại 5.126 đô la; 126 đô la dư ra là tiền lãi.
## t5
Ngân hàng đang đe dọa siết nợ (tịch biên) căn nhà của gia đình đó.
Công ty của anh ấy xử lý khoảng 3.000 vụ tịch biên tài sản thế chấp mỗi năm.
Lãi suất cố định giữ nguyên trong suốt kỳ hạn vay.
Hầu hết sản phẩm lãi suất thả nổi đều có mức trần cho mỗi lần điều chỉnh.
Nhiều chủ nhà tái cấp vốn khoản vay thế chấp khi lãi suất giảm.
Khi trả trước ít, người vay phải mua bảo hiểm khoản vay thế chấp.
Khoản vay thế chấp được thiết kế để trả dần (khấu trừ dần) trong 25 năm.
Giá nhà đang chững lại sau những đợt tăng mạnh trong các năm gần đây.
Phí ẩn cao là một điểm trừ đối với bên cho vay đó.
Cô ấy dùng căn nhà làm tài sản thế chấp cho khoản vay.
Người vay trả hai điểm phí để giảm lãi suất vay thế chấp.
Bên cho vay yêu cầu thẩm định giá căn nhà trước khi duyệt khoản vay.
Ngân hàng thu phí khởi tạo khoản vay 200 đô la.
Nhiều người Anh vay thế chấp từ hội tiết kiệm – cho vay nhà ở (building society).
Ngân hàng bán lẻ phục vụ người tiêu dùng thông thường và doanh nghiệp nhỏ.
Ngân hàng đầu tư làm việc với khách hàng doanh nghiệp lớn và thị trường tài chính.
Ôi không, tài khoản ngân hàng của tôi bị âm rồi!
Tôi ra cây ATM để vấn tin số dư.
Ngân hàng đã ghi nợ (trừ tiền) tài khoản của tôi cho khoản mua hàng.
## t8
Việc sáp nhập hai công ty đã tạo ra một doanh nghiệp mạnh hơn.
Công ty đã đưa ra đề nghị thâu tóm đối thủ cạnh tranh chính.
Nhà thầu được thuê xây trung tâm mua sắm mới.
Cô ấy vay có bảo đảm, dùng căn nhà làm tài sản thế chấp.
Nhà thầu phải nộp bảo lãnh thực hiện hợp đồng trước khi khởi công.
Nhà xuất khẩu yêu cầu thư tín dụng trước khi giao hàng.
Tiền gửi có kỳ hạn thường có lãi suất cao hơn tài khoản tiết kiệm.
Lợi suất cao của trái phiếu chính phủ thu hút nhà đầu tư dài hạn.
Một quỹ tín dụng phi lợi nhuận tái đầu tư lợi nhuận để mang lại lợi ích cho thành viên.
Quỹ tín dụng do chính các thành viên sở hữu và kiểm soát.
Ngân hàng đầu tư bảo lãnh phát hành cho đợt phát hành cổ phiếu mới.
Ngân hàng thương mại – đầu tư (merchant bank) cung cấp dịch vụ tư vấn doanh nghiệp và tài trợ thương mại.
Ngân hàng đánh giá khả năng trả nợ của người vay trước khi duyệt khoản vay.
Ngân hàng yêu cầu bảo lãnh tài chính trước khi duyệt khoản vay kinh doanh.
Để được lãi suất thấp, bạn phải chứng minh mình có uy tín tín dụng tốt.
Anh ấy hứa sẽ trả lại tiền trước cuối tháng.
Số tiền trả hằng tháng cho khoản vay mua xe này là 300 đô la.
Cô ấy gọi cho ngân hàng để hỏi về lãi suất vay thế chấp mới.
Chính phủ tăng ngân sách cho y tế và giáo dục.
Ngân hàng mở một công ty chứng khoán liên kết để cung cấp dịch vụ đầu tư.
Tổ chức tiết kiệm – cho vay (thrift) cung cấp khoản vay mua nhà cho cư dân địa phương.
Ngân hàng tiết kiệm tương hỗ thuộc sở hữu của chính những người gửi tiền.
Một tổ chức sở hữu tương hỗ thuộc về các thành viên của nó.
## t9
Cổ đông thực hiện quyền biểu quyết tại đại hội cổ đông thường niên.
Tổ chức tài chính nhà ở cung cấp khoản vay mua nhà cho người mua lần đầu.
Nhà đầu tư lớn tuổi thường thích danh mục đầu tư thận trọng.
Đầu tư vào tiền mã hóa được xem là rất rủi ro.
Công ty công nghệ đã huy động hàng tỷ đô la qua đợt IPO.
Hội đồng quản trị đang lập kế hoạch chiến lược cho năm năm tới.
Anh ấy làm ở bộ phận môi giới, thực hiện lệnh giao dịch cho khách hàng.
Việc mua lại công ty khởi nghiệp đã mở rộng thị phần của họ.
Cô ấy bỏ tiền vào một quỹ đầu tư bất động sản.
Chuyên viên phân tích tài chính dự báo ngành công nghệ sẽ suy giảm.
Anh ấy mua cổ phiếu của một công ty năng lượng tái tạo.
Thị trường chứng khoán giảm mạnh sau thông báo đó.
Công ty khởi nghiệp muốn huy động vốn để mở rộng ra toàn cầu.
Tập đoàn quyết định phát hành cổ phiếu để tài trợ cho nhà máy mới.
Người nắm cổ phiếu phổ thông thường có quyền biểu quyết.
Trái phiếu trả lãi định kỳ và hoàn trả tiền gốc khi đáo hạn.
Vào ngày đáo hạn, tổ chức phát hành trả lại mệnh giá trái phiếu.
Ngân hàng trung ương tăng lãi suất để kiểm soát lạm phát.
Cục Dự trữ Liên bang đóng vai trò ngân hàng trung ương của Hoa Kỳ.
Cơ quan quản lý tiền tệ đã can thiệp để ổn định tỷ giá.
Cung tiền tăng có thể dẫn đến lạm phát cao hơn.
Ngân hàng trung ương độc quyền phát hành tiền giấy.
Các nền kinh tế hiện đại dựa vào tiền pháp định thay vì tiền được bảo đảm bằng vàng.
Tiền giấy và tiền xu là phương tiện thanh toán hợp pháp ở hầu hết các nước.
Lạm phát cao làm giảm sức mua của người tiêu dùng.
Duy trì ổn định giá cả là mục tiêu hàng đầu của ngân hàng trung ương.
Ngân hàng trung ương áp dụng chính sách thắt chặt để hạ nhiệt nền kinh tế.
Mua chứng khoán chính phủ là một phần của chính sách tiền tệ mở rộng.
Dự trữ bắt buộc quy định ngân hàng phải giữ lại bao nhiêu phần tiền gửi.
Lượng tiền mặt lưu thông đã tăng trong năm ngoái.
Khách hàng có thể rút số tiền khả dụng của mình bất cứ lúc nào.
Ngân hàng dự trữ trả lãi (trả thù lao) cho các ngân hàng thương mại trên khoản tiền gửi của họ.
Ngân hàng phải tuân thủ các yêu cầu quản lý.
Sự giám sát của cơ quan quản lý giúp đảm bảo ngân hàng tuân thủ pháp luật.
Chính phủ đồng ý bảo lãnh các khoản vay để trấn an nhà đầu tư.
Các biện pháp mới được đưa ra để kiềm chế lạm phát.
## t10
Công tố viên quyết định truy tố giám đốc ngân hàng tội gian lận.
Ngân hàng đã thay đổi mạnh mẽ chính sách cho vay.
Những người chỉ trích cho rằng chính sách mới không hiệu quả.
Ngân hàng phải đánh giá rủi ro tín dụng trước khi duyệt khoản vay.
Việc tăng lãi suất làm giá trái phiếu giảm là một ví dụ về rủi ro thị trường.
Làn sóng rút tiền khiến ngân hàng gặp rủi ro thanh khoản.
Lỗi hệ thống máy tính có thể gây ra rủi ro vận hành.
Ngân hàng bị phạt vì không quản lý được rủi ro hành vi (đối xử với khách hàng).
Ngân hàng phải tăng cường bảo mật để ngăn chặn tội phạm tài chính.
Khách hàng nên cảnh giác với email lừa đảo (phishing).
Rửa tiền là hành vi bất hợp pháp ở hầu hết các nước.
Chính phủ hứa sẽ chống tham nhũng.
Công ty bị cáo buộc gian lận tài chính.
Người vay có thể vỡ nợ nếu không trả được các khoản hằng tháng.
Thanh khoản đo lường tốc độ tài sản có thể chuyển thành tiền mặt.
Khả năng thanh toán dài hạn nghĩa là tài sản đủ trang trải mọi nghĩa vụ nợ dài hạn.
Các công ty dùng hợp đồng kỳ hạn để phòng ngừa rủi ro biến động tỷ giá.
## t11
Công ty cố gắng giảm thiểu chi phí thu hồi nợ đang tăng.
Nhiều nhà giao dịch trẻ mua bán tiền tệ trên các sàn quốc tế.
Cô ấy thêm trái phiếu chính phủ vào danh mục đầu tư để cân bằng rủi ro.
Bất kỳ giấy tờ nợ hay vốn cổ phần nào bán ra công chúng đều là chứng khoán.
Cà phê trở thành mặt hàng sinh lời sau khi nguồn cung khan hiếm.
Anh ấy kiếm lời nhờ bán bất động sản thương mại ở trung tâm.
Cuộc khủng hoảng tài chính khu vực khiến nhiều đồng tiền châu Á mất giá.
Tin tức sai lệch đã gây hoảng loạn ngân hàng ở nhiều thành phố.
Sự sụp đổ của thị trường chứng khoán gây ra hoảng loạn ngân hàng trên diện rộng.
Hàng trăm khách hàng xếp hàng rút tiền trong vụ rút tiền ồ ạt.
Quản lý nợ kém đã đẩy chuỗi bán lẻ đến phá sản.
Cơ quan quản lý áp dụng tỷ lệ dự trữ chặt hơn như một biện pháp phòng ngừa rủi ro hệ thống.
Các chính phủ tuyên bố đình chỉ việc chuyển đổi tiền giấy sang vàng để giữ vàng.
Khi khủng hoảng, ngân hàng tìm đến ngân hàng trung ương với vai trò người cho vay cuối cùng.
Người gửi tiền nhỏ được bảo vệ bởi bảo hiểm tiền gửi.
Khách hàng để tiền chi tiêu trong tài khoản tiền gửi không kỳ hạn.
Chăm sóc khách hàng là chức năng kinh doanh sống còn với các công ty khởi nghiệp.
Các nhà xuất khẩu dễ bị ảnh hưởng bởi biến động tỷ giá.
Cắt giảm lãng phí là mục tiêu bao trùm của vị giám đốc mới.
Bán tháo trong hoảng loạn thường là một phản ứng vội vàng.
Tập đoàn công bố cổ tức tiền mặt 15%.
Mọi cổ đông lớn đều yêu cầu một lời giải thích.
Giữ lại lợi nhuận giúp vốn chủ sở hữu của công ty tăng đều.
Những người sáng lập vẫn nắm phần lớn cổ phiếu có quyền biểu quyết.
Các khoản nợ phải trả cho bên ngoài được ghi nhận là nợ phải trả.
## t14
Chính phủ quyết định giải cứu ngân hàng đang gặp khó khăn.
Công ty tái đầu tư lợi nhuận giữ lại vào một nhà máy mới.
Quy định mới yêu cầu các công ty công khai tình hình tài chính.
Kiểm toán viên xác nhận công ty có khả năng hoạt động liên tục.
Chỉ số chứng khoán tăng 2% hôm nay.
Đất nước rơi vào suy thoái sau hai quý tăng trưởng âm.
Giao dịch trên sàn bị tạm dừng một giờ.
Công ty báo cáo doanh số kỷ lục trong quý ba.
Ngành này đang chịu cảnh nhu cầu sụt giảm.
Niềm tin của người tiêu dùng giảm sau đợt tăng giá.
Chi tiêu của chính phủ cho cơ sở hạ tầng tăng trong năm nay.
Đất nước ghi nhận thặng dư thương mại vào năm ngoái.
Độ co giãn của cầu đối với hàng xa xỉ là cao.
Nhà máy sản xuất hàng tiêu dùng để xuất khẩu.
Sản xuất thừa thép khiến giá thép giảm.
Thuế mới sẽ tác động lớn đến các doanh nghiệp nhỏ.
Ngân sách tổng thể gộp ngân sách của mọi phòng ban.
Ngân sách tiền mặt cho biết khi nào công ty cần thêm vốn.
Ngân sách hoạt động bao gồm lương, tiền thuê và điện nước.
Công ty cắt giảm chi phí chung bằng cách chuyển đến văn phòng nhỏ hơn.
Công ty có đủ tiền mặt để trả cho nhà cung cấp.
Lập ngân sách cẩn thận giúp các hộ gia đình tiết kiệm tiền.
Dự báo doanh số giúp nhà quản lý lập kế hoạch sản xuất.
Thuế quan là một loại rào cản thương mại phổ biến.
Tự do hóa thương mại đã giúp nhiều nước tăng xuất khẩu.
Rào cản thương mại có thể làm các vấn đề nhân đạo trầm trọng hơn.
Hợp tác kinh tế giữa các quốc gia có thể giảm xung đột.
Sự phức tạp của hệ thống thuế gây khó hiểu cho các doanh nghiệp nhỏ.
Việc vận chuyển hàng hóa qua cảng bị chậm trễ vì cơn bão.
Báo cáo kết quả kinh doanh thể hiện doanh thu, chi phí và lợi nhuận.
Tiền trả cho nhà cung cấp được xếp vào dòng tiền từ hoạt động kinh doanh.
## t18
Chỉ số giá tiêu dùng tăng 0,3% trong tháng trước.
GNP tăng nhờ thu nhập từ các doanh nghiệp ở nước ngoài.
GDP tăng 5,2% trong quý ba.
Khi lãi suất tăng mạnh, bong bóng nhà đất vỡ.
Giá cổ phiếu và giấy phép xây dựng là những chỉ báo dẫn dắt quan trọng.
Chỉ báo đồng thời cho thấy tình hình hiện tại của nền kinh tế.
Tỷ lệ thất nghiệp là chỉ báo trễ.
Số nhà khởi công tăng có thể cho thấy niềm tin vào thị trường nhà ở.
Sự dịch chuyển lao động cho phép người lao động đến nơi có việc làm.
Giảm phát có thể khiến người tiêu dùng ngại chi tiêu.
Đình lạm nghĩa là giá cả tăng trong khi tăng trưởng vẫn yếu.
Biến động cao khiến khó dự đoán giá trong tương lai.
Chi tiêu tiêu dùng tăng khi người dân cảm thấy tự tin.
Nền kinh tế trì trệ có thể làm giảm lợi nhuận doanh nghiệp.
Đầu tư kinh doanh cải thiện năng suất và tăng trưởng.
Nhiều doanh nghiệp nhỏ chật vật để tồn tại trong thời kỳ suy thoái.
Sự ổn định kinh tế giúp thu hút nhà đầu tư nước ngoài.
Chính phủ nên xây dựng các chính sách bền vững.
Bảo vệ quyền con người là điều thiết yếu cho một xã hội công bằng.
Sự sụp đổ của một ngân hàng lớn ảnh hưởng đến toàn bộ hệ thống tài chính.
Công ty thông báo sa thải hàng loạt do doanh số giảm.
Ngân hàng trung ương có thể tăng lãi suất để ổn định nền kinh tế.
IMF hỗ trợ các nước đang gặp khó khăn kinh tế.
WTO giải quyết tranh chấp thương mại giữa các nước thành viên.
NAFTA tạo ra khu vực thương mại tự do giữa Canada, Mexico và Hoa Kỳ.
OPEC công bố cắt giảm sản lượng dầu.
ASEAN hướng đến thúc đẩy tăng trưởng kinh tế trong khu vực.
EU có những quy định nghiêm ngặt về bảo mật dữ liệu.
Các nhà lãnh đạo G20 thảo luận về ổn định kinh tế toàn cầu.
`;

/* Sắp xếp câu: dịch câu đáp án */
VI_RAW.reo = `
## o1
Số dư tối thiểu của tài khoản ngân hàng này là một trăm đô la.
Vui lòng giữ kỹ biên lai giao dịch này để tham khảo và lưu hồ sơ sau này.
Tài khoản tiết kiệm có thể giúp bạn nhận tiền lãi trên số tiền của mình.
Khách hàng yêu cầu thay thẻ ghi nợ bị hỏng.
Kế toán phải lập bảng cân đối kế toán vào cuối năm tài chính.
Tôi đưa phiếu rút tiền đã điền cho giao dịch viên ngân hàng.
Tôi muốn đổi tiền mặt.
Anh/chị có thể kiểm tra số dư tài khoản giúp tôi được không?
Tôi muốn rút 2.000 đô la từ tài khoản tiết kiệm.
Vui lòng nộp tờ séc trước khi chi nhánh đóng cửa hôm nay.
Khách hàng cần những giấy tờ gì để mở tài khoản tiết kiệm?
Tôi muốn mở một tài khoản vãng lai.
Jimmy đã chuyển sang một ngân hàng mới không thu phí duy trì tài khoản.
Mark cần đổi số won Hàn Quốc này sang đô la Mỹ.
## o2
Khách hàng nên theo dõi tài khoản để tránh bị thấu chi.
Tài khoản này yêu cầu số dư bình quân 500 đô la.
Anh/chị có thể giúp tôi làm hồ sơ vay mua ô tô không?
Tôi muốn chọn gói tiết kiệm dài hạn để có lãi suất cao hơn.
Người vay phải trả lại số tiền gốc cho ngân hàng.
Người mua phải trả chi phí hoàn tất giao dịch trước khi mua nhà.
Ngân hàng yêu cầu tài sản thế chấp cho khoản vay có bảo đảm.
Người vay phải trả lại tiền gốc vào cuối kỳ hạn.
Chủ nhà thường tái cấp vốn khoản vay thế chấp khi lãi suất giảm.
Anh/chị có muốn chúng tôi sắp xếp thẩm định giá không?
## o3
Việc sáp nhập giữa hai công ty đã thành công.
Bảo lãnh thực hiện hợp đồng bảo vệ khách hàng nếu nhà thầu không hoàn thành dự án.
Ngân hàng mở một công ty chứng khoán liên kết để cung cấp dịch vụ đầu tư.
Nhiều người thích ngân hàng tiết kiệm tương hỗ vì họ đưa ra lãi suất cạnh tranh.
Người vay không trả hết dư nợ sẽ phải chịu khoản phạt nặng.
Cần có lịch trả nợ chặt chẽ để đảm bảo ổn định tài chính.
Tiền gửi có kỳ hạn có lãi suất cao hơn.
Ngân hàng thương mại – đầu tư (merchant bank) cung cấp các dịch vụ tài chính.
Chênh lệch giá là phần lời của nhà giao dịch giữa giá mua và giá bán.
Người gửi tiền nhỏ được bảo vệ bởi bảo hiểm tiền gửi.
## o4
Cổ đông có quyền biểu quyết để tham gia vào các quyết định quan trọng của công ty.
Tổ chức tài chính nhà ở cung cấp dịch vụ tài chính để mua nhà.
Nhà đầu tư thận trọng thường thích các khoản đầu tư rủi ro thấp.
Tiền pháp định không được bảo đảm bằng hàng hóa vật chất như vàng.
Phương tiện thanh toán hợp pháp là tiền được pháp luật công nhận để thanh toán nợ.
Lạm phát là sự tăng chung của giá cả theo thời gian.
Ngân hàng trung ương xây dựng chính sách tiền tệ quốc gia.
Ổn định giá cả hỗ trợ tăng trưởng kinh tế bền vững.
Lạm phát làm tăng chi phí vay của các hộ gia đình như thế nào?
Anh/chị có thể giải thích cơ chế người cho vay cuối cùng hoạt động thế nào không?
## o5
Ngân hàng trung ương áp dụng chính sách thắt chặt để kiềm chế lạm phát đang tăng.
Lượng tiền mặt lưu thông giảm khi cơ quan quản lý tiền tệ tăng lãi suất.
Khách hàng có thể dùng ngay số tiền khả dụng để trả các hóa đơn gấp.
Công tố viên quyết định truy tố giám đốc ngân hàng tội gian lận.
Những người chỉ trích cho rằng việc tăng lãi suất mạnh sẽ gây hại cho doanh nghiệp nhỏ.
Ngân hàng dự trữ sẽ trả lãi cho các ngân hàng thương mại trên khoản tiền gửi họ nắm giữ.
Cần giám sát quản lý chặt chẽ hơn để bảo vệ khách hàng.
Chính phủ đồng ý bảo lãnh các khoản vay để trấn an nhà đầu tư.
Các vụ lừa đảo phishing lừa khách hàng tiết lộ mật khẩu.
Ngân hàng phải báo cáo hành vi rửa tiền và tham nhũng để chống tội phạm tài chính.
Tình trạng vỡ nợ tăng làm tăng rủi ro tín dụng cho ngân hàng.
Ngân hàng phải quản lý cẩn thận rủi ro thị trường và rủi ro thanh khoản.
Ngân hàng phải tuân thủ các quy định chống rửa tiền nghiêm ngặt.
## o6
Sự sụp đổ của thị trường chứng khoán gây ra hoảng loạn ngân hàng trên diện rộng.
Chính phủ quyết định giải cứu hãng hàng không đang gặp khó khăn để ngăn nó sụp đổ.
Giao dịch trên sàn chứng khoán bị tạm dừng sau khi chỉ số giảm mạnh.
Lợi nhuận giữ lại có thể được dùng để tài trợ cho tăng trưởng trong tương lai.
Chi tiêu tiêu dùng giảm mạnh trong thời kỳ suy thoái kinh tế.
Kiểm toán viên phải kiểm tra xem công ty có khả năng hoạt động liên tục hay không.
Cần có đủ vốn để ra mắt sản phẩm mới.
Dự báo giúp nhà quản lý lập ngân sách hoạt động.
Rào cản thương mại có thể hạn chế dòng hàng hóa giữa các quốc gia.
Các tổ chức nhân đạo đã cứu trợ các nạn nhân lũ lụt.
Suy thoái có thể tác động nghiêm trọng đến hoạt động cho vay của ngân hàng.
Sản xuất thừa hàng hóa dẫn đến dư thừa trên thị trường.
Hợp tác kinh tế giữa các quốc gia có thể giảm xung đột.
Nhà đầu tư đa dạng hóa danh mục để giảm rủi ro.
Thư tín dụng giảm rủi ro thanh toán trong thương mại quốc tế.
Dòng tiền từ hoạt động kinh doanh phản ánh các hoạt động cốt lõi của doanh nghiệp.
Ngân hàng thương mại bán lẻ nhận tiền gửi từ khách hàng cá nhân.
Các công ty phòng ngừa rủi ro biến động tỷ giá hối đoái.
Trên bảng cân đối kế toán, tài sản bằng nợ phải trả cộng vốn chủ sở hữu.
Hội đồng quản trị quyết định giữ lại lợi nhuận thay vì trả cổ tức.
Sao chúng ta không lập ngân sách tiền mặt trước nhỉ?
## o7
IMF hoạt động nhằm thúc đẩy hợp tác tiền tệ quốc tế và ổn định tài chính.
Sự dịch chuyển lao động có thể giúp các ngành thích ứng với suy thoái kinh tế và sa thải.
Số nhà khởi công là chỉ báo dẫn dắt cho hoạt động kinh tế và sự phục hồi trong tương lai.
NAFTA tạo ra khu vực thương mại tự do giữa Canada, Mexico và Hoa Kỳ.
Chính phủ can thiệp để ngăn thị trường nhà ở sụp đổ.
Đình lạm có đặc trưng là tăng trưởng thấp, thất nghiệp cao và lạm phát dai dẳng.
Tăng trưởng bền vững đòi hỏi chính phủ cân bằng giữa phát triển kinh tế và quyền con người.
Tổng đầu tư tư nhân đóng vai trò quan trọng trong việc duy trì ổn định kinh tế dài hạn.
Giảm phát có thể khiến người vay chật vật với gánh nặng nợ thực tế.
Chỉ số giá tiêu dùng biến động mạnh trong giai đoạn lạm phát cao.
Nếu anh/chị cung cấp báo cáo kết quả kinh doanh bảy năm qua, chúng tôi sẽ nắm rõ hơn tình hình công ty anh/chị.
Tỷ giá đồng euro hôm nay là bao nhiêu?
## o8
Tôi cần đổi số yên này sang đô la Mỹ.
Tỷ giá của quý ngân hàng cho đồng baht Thái là bao nhiêu?
Họ mua thực phẩm ở siêu thị bằng thẻ ghi nợ.
Bạn có để dành tiền cho lương hưu không?
Người vay muốn biết bên cho vay có cung cấp các lựa chọn tài chính linh hoạt không.
Anh/chị có thể cho tôi biết về chi phí hoàn tất giao dịch được không?
Kỳ hạn vay quyết định người vay có bao lâu để trả nợ.
Người vay có thể phải trả phí phạt trả nợ trước hạn nếu trả khoản vay sớm.
Ngân hàng duyệt khoản vay thế chấp để giúp người vay mua nhà mới.
Người mua cần tiết kiệm đủ tiền trả trước trước khi mua nhà.
Lãi suất cố định giúp người vay có khoản trả hằng tháng ổn định.
Một số người vay tái cấp vốn khoản vay thế chấp để có lãi suất thấp hơn.
Nếu người vay không trả được khoản vay thế chấp, ngân hàng có thể tịch biên tài sản ngay.
Mỗi ngày, ngân hàng kiểm tra xem tài khoản của khách hàng có bị âm không.
Tôi dùng tài khoản vãng lai ở một ngân hàng bán lẻ cho chi tiêu hằng ngày.
Tôi nên làm gì để bảo vệ tài khoản nếu bị mất thẻ ghi nợ?
Bảy mươi phần trăm khoản cho vay của chúng tôi là cho vay thế chấp mua nhà.
Xin hỏi anh/chị muốn rút bao nhiêu tiền?
Jimmy đã chuyển sang một ngân hàng mới không thu phí duy trì tài khoản.
Mark cần đổi số đô la Mỹ này sang won Hàn Quốc.
## o9
Sau đề nghị thâu tóm và sáp nhập, nhà thầu đã có được khoản vay có bảo đảm cùng bảo lãnh thực hiện hợp đồng.
Một ngân hàng vì lợi nhuận bảo lãnh cho các khoản tiền gửi có kỳ hạn bằng thư tín dụng.
Ngân hàng thương mại – đầu tư xác nhận khách hàng có khả năng trả hết dư nợ.
Nhà đầu tư hỏi về ngân sách trước khi bán cổ phiếu để trả nợ.
Tổ chức tiết kiệm – cho vay và ngân hàng tiết kiệm tương hỗ được tổ chức theo mô hình sở hữu tương hỗ.
Công ty phát hành cổ phiếu mới để huy động vốn.
Ngân hàng trung ương duy trì ổn định giá cả.
Mua lại (thâu tóm) là việc một công ty mua một công ty khác.
Doanh nghiệp độc quyền kiểm soát toàn bộ một thị trường.
Ngân hàng trả thù lao cho nhân viên dựa trên hiệu quả công việc.
Sự giám sát của cơ quan quản lý giúp đảm bảo sự ổn định của hệ thống ngân hàng.
Chúng ta thấy lượng tiền mặt lưu thông tăng lên.
Tiền mặt lưu thông gồm tiền giấy và tiền xu mà công chúng sử dụng.
Ngân hàng trung ương quyết định áp dụng chính sách thắt chặt để kiềm chế lạm phát.
Chúng ta cần giữ một ít tiền khả dụng cho các hoạt động khẩn cấp.
Thẩm phán quyết định truy tố doanh nhân vì tội gian lận.
Cơ quan quản lý tiền tệ có thể áp dụng các chính sách mới.
Những người chỉ trích đã phê phán quyết định của ngân hàng dự trữ.
Ngân hàng trung ương đã có những hành động quyết liệt.
## o10
Anh/chị có thể cho tôi biết tôi cần mang giấy tờ gì khi làm hồ sơ vay thế chấp không?
Bạn có biết ngân hàng thu bao nhiêu phí cho một lần chuyển tiền quốc tế không?
Nếu ngân hàng trung ương tăng lãi suất, việc vay tiền sẽ đắt hơn.
Ngân hàng từ chối duyệt khoản vay vì người nộp đơn không có uy tín tín dụng.
Nhà xuất khẩu dùng hợp đồng kỳ hạn để tự bảo vệ trước biến động tỷ giá.
Nếu chính phủ không giải cứu ngân hàng, hàng nghìn người gửi tiền đã mất hết tiền tiết kiệm.
Cán bộ tín dụng hỏi tôi đã từng vỡ nợ khoản vay nào trước đây chưa.
Lệnh chi định kỳ và lệnh ghi nợ trực tiếp khác nhau thế nào?
Ngân hàng cần giữ đủ tiền khả dụng để đáp ứng nhu cầu rút tiền của khách hàng.
Số tiền bạn có thể vay phụ thuộc vào thu nhập và lịch sử tín dụng của bạn.
Anh/chị sẽ gợi ý loại tài khoản nào cho người muốn tiết kiệm tiền nghỉ hưu?
Ngân hàng trung ương không chỉ kiểm soát cung tiền mà còn giám sát các ngân hàng thương mại.
`;

/* Sửa lỗi sai: dịch câu đã sửa + lý do */
VI_RAW.fix = `
## f1
Đại bồi thẩm đoàn quyết định truy tố cựu CEO sau khi tìm thấy bằng chứng tham nhũng cụ thể. — Sau "decided to" dùng động từ nguyên mẫu: indict.
Trong lễ hội mua sắm, các ngân hàng nhận thấy lượng tiền mặt lưu thông đạt mức kỷ lục. — Cụm cố định "currency in circulation", sau giới từ "in" cần danh từ.
Chính phủ quyết định áp dụng chính sách thắt chặt để hạ nhiệt thị trường bất động sản quá nóng. — Có mạo từ "a" nên danh từ phải ở số ít: policy.
Ngân hàng thường trả thù lao cho nhân viên theo hiệu quả công việc. — Sau chủ ngữ "Banks" (và trạng từ usually) cần động từ: remunerate, không phải danh từ remuneration.
Nếu người vay không trả được nợ, bên cho vay có thể tịch biên tài sản. — Sau động từ khuyết thiếu "may" dùng động từ nguyên mẫu: foreclose.
Năm ngoái công ty đã vỡ nợ khoản vay sau khi doanh số giảm mạnh. — Có "last year" nên chia thì quá khứ: defaulted.
Thanh khoản của ngân hàng yếu đến mức không đáp ứng được nhu cầu rút tiền của khách hàng. — Sau sở hữu cách "The bank's" cần danh từ: liquidity.
Ngân hàng thu của anh ấy phí phạt trả nợ trước hạn vì anh ấy trả khoản vay sớm hai năm. — Cần danh từ trong cụm "early payoff penalty".
Ngân hàng cần thẩm định giá căn nhà trước khi duyệt khoản vay thế chấp. — Sau mạo từ "an" cần danh từ: appraisal.
Việc sáp nhập hai ngân hàng đã tạo ra bên cho vay lớn nhất cả nước. — Sau "A" cần danh từ: merger (merge là động từ).
Công ty quyết định phát hành cổ phiếu mới để huy động vốn mở rộng. — "raise capital" (ngoại động từ, có tân ngữ); "rise" là nội động từ, không đi với tân ngữ.
Sự biến động mạnh của thị trường chứng khoán khiến nhà đầu tư lo lắng. — Sau tính từ "High" và làm chủ ngữ cần danh từ: volatility.
## f2
Rửa tiền là quá trình bất hợp pháp nhằm che giấu nguồn gốc của tiền phạm pháp. — Sau giới từ "of" động từ thêm -ing: hiding.
Hội đồng quản trị đã thông qua việc mua lại một đối thủ nhỏ hơn. — Sau "the" và trước "of" cần danh từ: acquisition.
Ngân hàng thương mại phải giữ một mức dự trữ tối thiểu, gọi là dự trữ bắt buộc. — Thuật ngữ đúng là danh từ "reserve requirement".
Khách hàng có séc bị trả về do không đủ tiền có thể phải trả phí. — Cụm cố định "non-sufficient funds" luôn ở số nhiều.
Nền kinh tế trì trệ đến mức nhiều công ty thông báo sa thải. — Sau động từ "was" và "so" cần tính từ: sluggish.
Người vay có uy tín tín dụng thường được lãi suất thấp hơn. — Trước danh từ "borrower" cần tính từ: creditworthy.
Ngân hàng trung ương đóng vai trò người cho vay cuối cùng của các ngân hàng thương mại. — Thành ngữ cố định "lender of last resort" (số ít).
Cô ấy bị truy tố tội gian lận sau cuộc kiểm toán. — Câu bị động "was + V3": indicted.
Cổ đông có quyền biểu quyết đối với các quyết định quan trọng của công ty. — Cụm "voting rights" dùng số nhiều.
Tháng trước ngân hàng trung ương đã tăng lãi suất để kiềm chế lạm phát. — "raise" (ngoại động từ) có tân ngữ "interest rates"; quá khứ là raised. "rose" là quá khứ của nội động từ rise.
Năm ngoái công ty đã trả khoản cổ tức lớn cho cổ đông. — Có mốc thời gian "Last year" nên dùng quá khứ đơn: paid, không dùng hiện tại hoàn thành.
## f3
Khách hàng muốn đăng ký vay thế chấp để mua nhà mới. — Cụm động từ "apply for" (xin, đăng ký).
Mọi tổ chức tài chính phải tuân thủ các quy định chống rửa tiền. — Cụm "comply with" (tuân thủ).
Chính phủ đã phải giải cứu ngân hàng để ngăn khủng hoảng tài chính. — Cụm động từ "bail out" (giải cứu).
Anh ấy vay 10.000 đô la để mua ô tô. — "take out a loan" (vay tiền); "take up" là bắt đầu một sở thích/công việc.
Nhà xuất khẩu phòng ngừa rủi ro tỷ giá bằng hợp đồng kỳ hạn. — Cụm "hedge against" (phòng ngừa rủi ro trước…).
Quy định mới nhằm ngăn ngân hàng chấp nhận rủi ro quá mức. — Cấu trúc "prevent sb from doing sth".
Cô ấy trả hóa đơn điện bằng lệnh ghi nợ trực tiếp, nên số tiền có thể thay đổi mỗi tháng. — Số tiền thay đổi thì dùng direct debit; standing order chỉ trả một số tiền cố định.
Tài khoản của tôi bị âm vì tôi đã tiêu nhiều hơn số tiền mình có. — "in the red" = bị âm/nợ; "in the black" = có lãi, số dư dương.
Nhà đầu tư thích rủi ro thấp được gọi là nhà đầu tư thận trọng. — Thích rủi ro thấp là conservative; risky nghĩa là rủi ro, mạo hiểm.
IPO là khi một công ty bán cổ phiếu ra công chúng lần đầu tiên. — IPO = Initial (lần đầu) Public Offering.
Trong cặp EUR/USD, đồng euro là đồng tiền yết giá (cơ sở). — Đồng tiền đứng trước là base currency; đồng đứng sau là quote currency.
Chính sách thắt chặt thường làm giảm cung tiền. — Contractionary (thắt chặt) làm cung tiền giảm; expansionary mới làm tăng.
Thất nghiệp là chỉ báo trễ vì nó thay đổi sau khi nền kinh tế đã chậm lại. — Thay đổi SAU nền kinh tế là lagging; leading là thay đổi TRƯỚC.
GDP đo giá trị hàng hóa và dịch vụ được sản xuất bên trong lãnh thổ một quốc gia. — GDP tính trong lãnh thổ (within); GNP mới tính theo công dân, kể cả ở nước ngoài.
Ngân hàng ghi có hoàn tiền vào tài khoản của tôi nên số dư tăng lên. — Tiền vào tài khoản là credit (ghi có); debit là trừ tiền.
`;

/* Trắc nghiệm A–D: dịch câu hỏi kèm đáp án đúng. "rev" = bộ Review Topics (mảng MCQ) */
VI_RAW.mcq = `
## rev
Nhiệm vụ chính của ngân hàng trung ương là giữ lạm phát thấp và dễ dự đoán để sức mua của đồng tiền không bị bào mòn nhanh. Mục tiêu này gọi là ổn định giá cả.
Sự tăng liên tục của mức giá chung của hàng hóa và dịch vụ trong nền kinh tế theo thời gian gọi là lạm phát.
Khoản tiền công ty trả cho cổ đông từ lợi nhuận gọi là cổ tức.
Trả dần một khoản nợ bằng các khoản thanh toán định kỳ gồm gốc và lãi là trả dần (amortize) khoản vay.
Số tiền người vay phải trả trước khi vay thế chấp gọi là khoản trả trước (down payment).
Chính sách thắt chặt được ngân hàng trung ương áp dụng để giảm cung tiền và hạ nhiệt nền kinh tế quá nóng.
Tội phạm gửi email giả danh ngân hàng để lừa khách hàng tiết lộ mật khẩu. Đây là tội phạm lừa đảo qua mạng (phishing).
Lần đầu một công ty tư nhân chào bán cổ phiếu ra công chúng trên thị trường chứng khoán gọi là IPO.
Ngân hàng đối mặt nguy cơ người vay không trả được gốc và lãi đúng hạn. Đây là rủi ro tín dụng.
Sự sụt giảm chung của giá hàng hóa và dịch vụ (lạm phát âm) là giảm phát.
Giai đoạn kinh tế đi xuống với hoạt động kinh doanh suy giảm gọi là suy thoái.
Cuối tháng, ngân hàng gửi tài liệu liệt kê mọi khoản gửi, rút, phí và số dư cuối kỳ. Đó là sao kê tài khoản.
Nền kinh tế cùng lúc có lạm phát cao, tăng trưởng chậm và thất nghiệp cao. Hiện tượng này gọi là đình lạm.
Rất nhiều người gửi tiền đổ xô rút tiền cùng lúc vì sợ ngân hàng sụp đổ. Đây là hiện tượng rút tiền ồ ạt (bank run).
Tài khoản cho phép gửi và rút tiền bất cứ lúc nào mà không cần báo trước, thường ít hoặc không có lãi, là tiền gửi không kỳ hạn.
Khoản vay dài hạn để mua bất động sản, dùng chính tài sản đó làm bảo đảm, gọi là khoản vay thế chấp.
Khi khách hàng rút quá số dư khả dụng, ngân hàng có thể thu phí thấu chi.
Tổ chức chủ yếu phục vụ người tiêu dùng và doanh nghiệp nhỏ bằng tài khoản tiết kiệm và khoản vay cá nhân là ngân hàng bán lẻ.
Tổ chức giúp doanh nghiệp huy động vốn bằng cách bảo lãnh phát hành chứng khoán mới và tư vấn sáp nhập là ngân hàng đầu tư.
Một hợp tác xã phi lợi nhuận do thành viên sở hữu, cùng góp tiền tiết kiệm để cho nhau vay, là quỹ tín dụng.
Tỷ lệ tối thiểu tiền gửi mà ngân hàng thương mại phải giữ lại thay vì cho vay là dự trữ bắt buộc.
Khi ngân hàng trung ương mua chứng khoán chính phủ để bơm thanh khoản và kích thích kinh tế, đó là chính sách mở rộng.
Với vai trò người cho vay cuối cùng, ngân hàng trung ương cấp thanh khoản khẩn cấp cho các ngân hàng thiếu tiền mặt tạm thời.
Chứng khoán nợ trả lãi coupon định kỳ và hoàn trả gốc khi đáo hạn là trái phiếu.
Khác với người nắm trái phiếu, người nắm cổ phiếu phổ thông sở hữu một phần vốn và thường có quyền biểu quyết.
Khi hai công ty có quy mô tương đương hợp lại thành một thực thể mới, giao dịch đó là sáp nhập.
Báo cáo tài chính thể hiện tài sản, nợ phải trả và vốn chủ sở hữu của công ty tại một thời điểm là bảng cân đối kế toán.
Tiền thu từ bán hàng và tiền trả cho nhà cung cấp, nhân viên được xếp vào hoạt động kinh doanh trên báo cáo lưu chuyển tiền tệ.
Trong thương mại quốc tế, thư tín dụng là cam kết của ngân hàng bên nhập khẩu sẽ thanh toán cho bên xuất khẩu khi xuất trình chứng từ giao hàng.
Tỷ giá chuyển đổi một đồng tiền sang đồng tiền khác để giao trong vòng hai ngày làm việc là tỷ giá giao ngay.
Rủi ro ngân hàng không có đủ tiền mặt để đáp ứng các nghĩa vụ ngắn hạn là rủi ro thanh khoản.
Rửa tiền là quá trình bất hợp pháp che giấu nguồn gốc tiền phạm pháp qua các giao dịch chuyển tiền phức tạp.
## t1
Trong báo giá EUR/USD = 1,0850, đồng euro là đồng tiền yết giá (cơ sở).
Trong báo giá EUR/USD = 1,0850, đô la Mỹ – đồng tiền dùng để thể hiện giá – là đồng tiền định giá.
Mức giá mà nhà giao dịch sẵn sàng mua đồng tiền yết giá là giá mua (bid).
Mức giá mà nhà giao dịch sẵn sàng bán đồng tiền yết giá là giá bán (ask).
Chênh lệch giữa giá bán và giá mua, là lợi nhuận của nhà giao dịch, gọi là spread.
Khách hàng đưa 20 đô la cho món hàng 17 đô la. 3 đô la thu ngân trả lại là tiền thối.
Giá trị của một đồng tiền tính theo đồng tiền khác là tỷ giá hối đoái.
Một du khách Việt Nam mua euro trước khi sang Pháp. Với cô ấy, euro là ngoại tệ.
Tiền người lao động ở nước ngoài gửi về cho gia đình gọi là kiều hối.
Lệnh viết yêu cầu ngân hàng trả một số tiền nhất định từ tài khoản của người viết cho người khác là séc.
## t3
Mẫu khách hàng điền khi nộp tiền vào tài khoản là phiếu gửi tiền.
Khách hàng muốn rút tiền tại quầy phải điền phiếu rút tiền.
Chứng từ giao dịch viên đưa cho khách để chứng minh giao dịch đã thực hiện là biên lai giao dịch.
Séc do chính ngân hàng phát hành và bảo đảm, chi từ tiền của ngân hàng, là séc ngân hàng (séc thủ quỹ).
Lệnh yêu cầu ngân hàng trả cùng một số tiền cố định cho cùng một người vào ngày định kỳ, như tiền thuê nhà hằng tháng, là lệnh chi định kỳ.
Thỏa thuận cho phép một công ty, như công ty điện lực, trích số tiền khác nhau từ tài khoản của bạn mỗi tháng là lệnh ghi nợ trực tiếp.
Khi chủ lao động chuyển lương điện tử thẳng vào tài khoản ngân hàng của nhân viên, gọi là chuyển khoản trực tiếp (direct deposit).
Số tiền thấp nhất khách hàng phải giữ trong tài khoản để không bị tính phí là số dư tối thiểu.
Thẻ trừ tiền trực tiếp từ tài khoản khách hàng mỗi lần thanh toán là thẻ ghi nợ.
Tài khoản chủ yếu dùng cho thanh toán hằng ngày, nhận lương, trả hóa đơn, thường ít lãi, là tài khoản vãng lai.
Khoản phí hằng tháng một số ngân hàng thu chỉ để duy trì tài khoản là phí duy trì tài khoản.
Người gửi tiền vào tài khoản ngân hàng là người gửi tiền.
Thu nhập định kỳ một người nhận được sau khi nghỉ hưu là lương hưu.
## t4
Tờ séc bị ngân hàng từ chối thanh toán vì tài khoản không đủ tiền là séc bị trả lại.
Chữ viết tắt NSF trên thông báo của ngân hàng nghĩa là tài khoản không đủ số dư.
Khoản vay dùng riêng để mua ô tô là khoản vay mua ô tô.
Số tiền vay ban đầu, chưa tính lãi, là tiền gốc.
Khoảng thời gian phải trả hết khoản vay là kỳ hạn vay.
Khoản phí thu khi người vay trả nợ trước ngày thỏa thuận là phí phạt trả nợ trước hạn.
Phần giá mua nhà người mua trả bằng tiền mặt ngay từ đầu, trước khi vay phần còn lại, là khoản trả trước.
Các khoản phí như phí pháp lý, phí thẩm định khi hoàn tất mua bất động sản là chi phí hoàn tất giao dịch.
Cá nhân hoặc tổ chức cấp tiền cho người vay là bên cho vay.
Khoản vay cho mục đích cá nhân bất kỳ như học tập hay du lịch, thường không cần tài sản bảo đảm, là vay tiêu dùng cá nhân.
Rút tiền từ tài khoản vãng lai nhiều hơn số tiền có trong đó tạo ra khoản thấu chi.
## t5
Khi người vay ngừng trả nợ thế chấp, bên cho vay có thể tịch biên và lấy tài sản.
Lãi suất giữ nguyên trong suốt kỳ hạn vay là lãi suất cố định.
Lãi suất có thể lên xuống theo thị trường là lãi suất thả nổi (điều chỉnh).
Vay một khoản mới với lãi suất thấp hơn để trả khoản vay hiện tại là tái cấp vốn.
Bảo hiểm bảo vệ bên cho vay nếu người vay trả trước ít không trả được nợ là bảo hiểm khoản vay thế chấp.
Các khoản phí trả trước khi hoàn tất giao dịch để giảm lãi suất vay thế chấp gọi là điểm (points).
Trả dần một khoản vay qua các khoản định kỳ gồm gốc và lãi là trả dần (amortize) khoản vay.
Ước tính chuyên môn về giá trị thị trường của tài sản là thẩm định giá.
Khoản phí bên cho vay thu để xử lý hồ sơ vay mới là phí khởi tạo khoản vay.
Ở Anh, tổ chức tài chính do thành viên sở hữu, chủ yếu cung cấp tài khoản tiết kiệm và vay mua nhà, là building society.
Ngân hàng phục vụ người tiêu dùng thông thường và doanh nghiệp nhỏ là ngân hàng bán lẻ.
Nếu bạn đã tiêu nhiều hơn số tiền trong tài khoản, tài khoản của bạn đang bị âm (in the red).
Khi ngân hàng trừ tiền trong tài khoản để thanh toán một khoản mua, ngân hàng ghi nợ tài khoản của bạn.
## t8
Khi hai công ty đồng ý hợp nhất thành một công ty, đó là sáp nhập.
Đề nghị của một công ty mua đủ cổ phần để nắm quyền kiểm soát công ty khác là đề nghị thâu tóm.
Khoản vay được bảo đảm bằng tài sản như nhà hay ô tô là khoản vay có bảo đảm.
Cam kết của ngân hàng bồi thường cho khách hàng nếu nhà thầu không hoàn thành công việc là bảo lãnh thực hiện hợp đồng.
Công ty hoặc cá nhân được thuê thi công theo hợp đồng là nhà thầu.
Tiền gửi trong một thời hạn cố định, thường có lãi suất cao hơn, là tiền gửi có kỳ hạn.
Lợi nhuận thu được từ một khoản đầu tư, như lãi trái phiếu, là lợi suất.
Ngân hàng đánh giá người vay có đủ thu nhập để trả hằng tháng hay không bằng cách xem xét khả năng trả nợ.
Người vay có lịch sử tín dụng tốt và có khả năng trả đúng hạn là người có uy tín tín dụng.
Gọi cho ngân hàng để hỏi lãi suất vay thế chấp hiện tại là hỏi thông tin (inquire) về chúng.
Tổ chức tiết kiệm – cho vay cung cấp khoản vay mua nhà cho cư dân địa phương là thrift.
Ngân hàng tiết kiệm do người gửi tiền sở hữu thay vì cổ đông là ngân hàng tiết kiệm tương hỗ.
Công ty liên kết với ngân hàng, mua bán cổ phiếu và trái phiếu cho khách hàng, là công ty chứng khoán liên kết.
## t9
Quyền của cổ đông được bỏ phiếu cho các quyết định quan trọng của công ty gọi là quyền biểu quyết.
Nhà đầu tư thích các khoản đầu tư an toàn, rủi ro thấp được mô tả là thận trọng.
Việc một công ty mua một công ty khác là mua lại (thâu tóm).
Người có công việc nghiên cứu dữ liệu tài chính và dự báo xu hướng thị trường là chuyên viên phân tích.
Bộ phận của ngân hàng mua bán cổ phiếu thay cho khách hàng là bộ phận môi giới.
Công ty bán cổ phiếu mới ra công chúng để huy động vốn được gọi là phát hành cổ phiếu.
Tổng lượng tiền có trong nền kinh tế tại một thời điểm là cung tiền.
Tiền có giá trị vì chính phủ quy định như vậy, không phải vì được bảo đảm bằng vàng, là tiền pháp định.
Tiền giấy và tiền xu bắt buộc phải được chấp nhận theo luật khi thanh toán nợ là phương tiện thanh toán hợp pháp.
Quyền duy nhất được cung cấp một sản phẩm, như quyền phát hành tiền của ngân hàng trung ương, là độc quyền.
Lượng tiền giấy và tiền xu công chúng đang sử dụng tại một thời điểm là tiền mặt lưu thông.
Tiền trong tài khoản khách hàng có thể rút và dùng ngay là tiền khả dụng.
Khi ngân hàng trung ương trả lãi cho ngân hàng thương mại trên khoản dự trữ họ nắm giữ, tức là trả thù lao cho họ.
Chính phủ đưa ra biện pháp hạn chế giá cả tăng là đang cố kiềm chế lạm phát.
Khi chính phủ đồng ý bảo lãnh khoản vay của một công ty, tức là chính phủ bảo lãnh (back) các khoản vay đó.
Sự giám sát độc lập của cơ quan chức năng để đảm bảo ngân hàng tuân thủ quy định là giám sát quản lý (regulatory oversight).
## t10
Công tố viên chính thức buộc tội một giám đốc ngân hàng phạm tội nghiêm trọng. Họ truy tố ông ta.
Một thay đổi đột ngột và cực đoan trong chính sách cho vay là thay đổi mạnh mẽ (drastic).
Rủi ro tổn thất do hệ thống, quy trình hoặc con người gặp sự cố, như sự cố CNTT, là rủi ro vận hành.
Rủi ro ngân hàng đối xử không công bằng với khách hàng hoặc bán sản phẩm không phù hợp là rủi ro hành vi.
Rủi ro thua lỗ do thay đổi lãi suất, tỷ giá hoặc giá cổ phiếu là rủi ro thị trường.
Đưa tiền cho quan chức để có lợi thế không công bằng là một ví dụ về tham nhũng.
Lừa dối người khác để chiếm đoạt tiền bất hợp pháp, ví dụ làm giả sổ sách, là gian lận.
Không trả các khoản bắt buộc của khoản vay là vỡ nợ.
Mức độ nhanh và dễ chuyển một tài sản thành tiền mặt mà không mất giá trị là tính thanh khoản.
Khả năng của công ty trả mọi khoản nợ dài hạn là khả năng thanh toán (solvency).
Dùng hợp đồng kỳ hạn để bảo vệ doanh nghiệp khỏi thua lỗ do biến động tỷ giá là phòng ngừa rủi ro (hedging).
Các hoạt động bất hợp pháp như gian lận, rửa tiền và tham nhũng trong ngành tài chính gọi là tội phạm tài chính.
## t11
Tập hợp các khoản đầu tư khác nhau của một cá nhân hay tổ chức là danh mục đầu tư.
Nguyên liệu thô như dầu, cà phê hay vàng được mua bán với khối lượng lớn là hàng hóa cơ bản.
Tài sản tài chính có thể giao dịch như cổ phiếu hay trái phiếu là chứng khoán.
Đất đai và nhà cửa được gọi là bất động sản.
Sự sụt giảm đột ngột và mạnh của giá cổ phiếu trên toàn thị trường là sự sụp đổ chứng khoán.
Khi một cá nhân hay công ty bị tuyên bố hợp pháp là không trả được nợ, gọi là phá sản.
Trong khủng hoảng, chính phủ tạm ngừng đổi tiền giấy sang vàng. Đây là đình chỉ khả năng chuyển đổi.
Cơ chế bảo đảm người gửi tiền được nhận lại tiền, tới một hạn mức, nếu ngân hàng phá sản là bảo hiểm tiền gửi.
Nhà xuất khẩu dễ bị ảnh hưởng bởi biến động tỷ giá. Họ dễ bị tác động (susceptible) bởi những thay đổi này.
Bán hết cổ phiếu trong hoảng loạn mà không suy nghĩ kỹ là một quyết định vội vàng.
Giá trị công ty thuộc về chủ sở hữu sau khi trả hết nợ là vốn chủ sở hữu.
Chi phí bên cho vay phải bỏ ra để thu hồi nợ chưa trả là chi phí thu hồi nợ.
Trên bảng cân đối kế toán, các khoản nợ và nghĩa vụ công ty phải trả cho bên khác là nợ phải trả.
Cá nhân hoặc tổ chức sở hữu cổ phần của một công ty là cổ đông.
## t14
Khi chính phủ dùng tiền công để cứu một ngân hàng đang sụp đổ, tức là chính phủ giải cứu ngân hàng đó.
Lợi nhuận công ty giữ lại để tái đầu tư thay vì chia cho cổ đông là lợi nhuận giữ lại.
Kiểm toán viên kiểm tra xem công ty có thể tiếp tục hoạt động trong tương lai gần hay không, tức là có hoạt động liên tục không.
Con số đo lường sự thay đổi của giá hoặc giá trị, như VN-Index, là chỉ số.
Giai đoạn hoạt động kinh tế giảm sút đáng kể, thường là hai quý tăng trưởng âm liên tiếp, là suy thoái.
Tổng giá trị hàng hóa công ty bán được trong một kỳ là doanh số.
Phần thu vượt chi, hoặc xuất khẩu vượt nhập khẩu, là thặng dư.
Mức độ cầu thay đổi khi giá thay đổi được đo bằng độ co giãn.
Sản xuất nhiều hàng hơn mức thị trường có thể mua là sản xuất thừa.
Ngân sách tổng hợp ngân sách của mọi phòng ban là ngân sách tổng thể.
Kế hoạch thể hiện các khoản thu và chi tiền mặt dự kiến theo từng tháng là ngân sách tiền mặt.
Chi phí kinh doanh thường xuyên như tiền thuê, điện, lương văn phòng là chi phí chung.
Thuế nhập khẩu, hạn ngạch và các biện pháp hạn chế thương mại quốc tế là rào cản thương mại.
Gỡ bỏ các hạn chế đối với thương mại quốc tế là tự do hóa thương mại.
Ước tính doanh số, chi phí hoặc tình hình kinh tế trong tương lai là dự báo.
Báo cáo tài chính thể hiện doanh thu, chi phí và lợi nhuận của công ty trong một kỳ là báo cáo kết quả kinh doanh.
## t18
Chỉ số đo sự thay đổi giá trung bình của hàng hóa, dịch vụ mà các hộ gia đình mua là chỉ số giá tiêu dùng (CPI).
Tổng giá trị hàng hóa và dịch vụ sản xuất trong lãnh thổ một quốc gia trong một năm là GDP.
Tổng giá trị do công dân và doanh nghiệp của một nước tạo ra, kể cả thu nhập từ nước ngoài, là GNP.
Tình trạng giá nhà tăng vượt xa giá trị thực rồi giảm mạnh là bong bóng nhà đất.
Các số liệu kinh tế thường thay đổi trước khi toàn bộ nền kinh tế thay đổi là chỉ báo dẫn dắt.
Thất nghiệp, thường chỉ tăng sau khi kinh tế đã chậm lại, là chỉ báo trễ.
Số nhà mới bắt đầu xây trong một kỳ gọi là số nhà khởi công.
Mức độ dễ dàng người lao động chuyển việc hoặc chuyển vùng là sự dịch chuyển lao động.
Những thay đổi giá lớn, đột ngột và thường xuyên gọi là biến động (volatility).
Nền kinh tế tăng trưởng rất chậm, cầu yếu được mô tả là trì trệ.
Cho người lao động nghỉ việc vì không đủ việc làm là sa thải.
Tổ chức quốc tế cho các nước gặp khó khăn kinh tế nghiêm trọng vay tiền là IMF (Quỹ Tiền tệ Quốc tế).
Tổ chức đặt ra luật thương mại toàn cầu và giải quyết tranh chấp thương mại giữa các nước thành viên là WTO.
Nhóm các nước xuất khẩu dầu điều phối sản lượng và giá dầu là OPEC.
Tổ chức khu vực của các nước Đông Nam Á, trong đó có Việt Nam, là ASEAN.
Phát triển đáp ứng nhu cầu hiện tại mà không gây hại cho các thế hệ tương lai là phát triển bền vững.
`;

VI_RAW.mcq2 = `
## c1
Thứ gì có đầu và đuôi nhưng không có thân? Đồng xu (mặt ngửa – head, mặt sấp – tail).
Tôi cần đổi một ít euro sang đô la Úc.
Anh ấy nghĩ khóa học tài chính đắt đỏ đó là sự lãng phí tiền.
Lương cao hơn thường dẫn đến chi tiêu tiêu dùng nhiều hơn.
Sau khi nghỉ hưu, ông ấy nhận lương hưu từ chủ cũ.
Sinh viên nên ghi lại chi phí hằng tháng trước khi đăng ký vay.
Thu nhập hằng tháng của cô ấy đủ trang trải tiền thuê nhà, ăn uống và trả nợ.
Tôi cho bạn mượn một trăm đô la và mong cô ấy sớm trả lại (lend = cho mượn, borrow = đi mượn; pay back = trả lại).
Cô ấy để dành một khoản tiền cho các chi phí bất ngờ ("a sum of" đi được với mạo từ "a").
Tôi trả tiền mua hàng tạp hóa bằng séc (pay for + món hàng).
Trong cặp tiền USD/CAD, đồng tiền định giá là CAD (đồng đứng sau).
Trong cặp tiền EUR/USD, đồng tiền yết giá (cơ sở) là EUR (đồng đứng trước).
Tỷ giá mà một công ty sẽ mua hoặc bán một đồng tiền là tỷ giá hối đoái.
Khoản phí khi thực hiện giao dịch ngoại hối là tiền hoa hồng (commission).
## c2
Với khoản vay thế chấp lãi suất cố định, lãi suất hằng tháng sẽ không bao giờ thay đổi trong suốt thời gian vay.
Người vay thường tái cấp vốn khoản vay thế chấp khi lãi suất giảm mạnh để giảm khoản trả hằng tháng.
Trước khi duyệt khoản vay mua nhà, bên cho vay yêu cầu thẩm định giá chính thức để xác định giá trị thị trường hợp lý.
Khi tài khoản có số dư âm hoặc bị thấu chi, người ta thường nói tài khoản "đang âm" (in the red).
Trong tài trợ thương mại quốc tế, thư tín dụng (L/C) là chứng từ do ngân hàng phát hành bảo đảm người bán sẽ được người mua thanh toán.
Trả dần một khoản nợ theo thời gian qua các kỳ trả định kỳ là trả dần (amortize) khoản vay.
Người vay dùng căn hộ làm tài sản thế chấp cho khoản vay ngân hàng.
Nếu bạn không trả được tiền vay thế chấp hằng tháng trong thời gian dài, ngân hàng có thể tịch biên nhà của bạn.
Tôi cho thẻ ATM vào máy chỉ để vấn tin số dư.
Ngân hàng bán lẻ là loại tổ chức tài chính phục vụ khách hàng cá nhân thay vì các tập đoàn lớn.
## c3
Khoản vay có bảo đảm là hình thức hỗ trợ tài chính được bảo đảm bằng tài sản thế chấp như nhà đất, nhằm giảm rủi ro cho bên cho vay.
Trong thương mại quốc tế, ngân hàng phát hành thư tín dụng (L/C) để bảo đảm thanh toán cho người bán khi xuất trình đủ chứng từ.
Tiền gửi vào ngân hàng trong một thời hạn cố định, thường với lãi suất thỏa thuận, gọi là tiền gửi có kỳ hạn.
Lợi nhuận hằng năm nhà đầu tư thu được từ khoản đầu tư gọi là lợi suất.
Sau nhiều năm làm việc vất vả, chủ doanh nghiệp đã trả hết dư nợ khoản vay thế chấp thương mại.
Việc hợp nhất hai công ty thành một gọi là sáp nhập.
Đề nghị của một công ty muốn mua một công ty khác gọi là đề nghị thâu tóm.
Công ty hoặc cá nhân được thuê làm việc cho một công ty khác gọi là nhà thầu.
Cam kết bảo đảm nhà thầu hoàn thành dự án đúng điều khoản hợp đồng gọi là bảo lãnh thực hiện hợp đồng.
Tổ chức hoạt động chủ yếu để kiếm lợi nhuận cho chủ sở hữu là tổ chức vì lợi nhuận.
Công ty có tài chính ổn định và lịch sử tín dụng tốt được xem là đủ uy tín tín dụng để được duyệt vay.
Trước khi triển khai dự án mở rộng, người quản lý yêu cầu phòng kế toán lập ngân sách chi tiết cho các chi phí dự kiến.
Công ty quyết định xin khoản vay có bảo đảm vì họ sẵn sàng đưa tài sản ra làm thế chấp.
Tổ chức tài chính chuyên bảo lãnh phát hành, tư vấn M&A và các giao dịch doanh nghiệp lớn gọi là merchant bank.
Ngân hàng phát hành bảo lãnh thực hiện hợp đồng để bảo đảm công ty xây dựng hoàn thành dự án đúng điều khoản.
## c4
Công ty khởi nghiệp công nghệ thông báo đợt IPO (phát hành lần đầu ra công chúng) thành công, huy động hàng triệu đô la ngay ngày giao dịch đầu tiên.
Thuật ngữ chỉ "tiền giấy hoặc tiền xu chính thức dùng trong một quốc gia" là phương tiện thanh toán hợp pháp (legal tender).
Thuật ngữ chỉ "tổ chức hoặc ngân hàng giúp người dân vay tiền mua nhà" là tổ chức tài chính nhà ở.
Thuật ngữ chỉ "người có công việc nghiên cứu thông tin tài chính và xu hướng kinh doanh" là chuyên viên phân tích.
Thuật ngữ chỉ "bộ phận của công ty xử lý mua bán cổ phiếu cho khách hàng" là bộ phận môi giới.
Thuật ngữ chỉ "lập mục tiêu và hành động dài hạn cho doanh nghiệp" là lập kế hoạch chiến lược.
Thuật ngữ chỉ "tiền giấy có giá trị vì chính phủ quy định như vậy" là tiền pháp định (fiat money).
Từ chỉ "thích các quyết định an toàn, rủi ro thấp khi đầu tư" là thận trọng (conservative).
Tổ chức tài chính nhà ở chuyên cung cấp khoản vay thế chấp dài hạn giúp cá nhân mua nhà ở.
Nhà đầu tư ngại rủi ro với chiến lược đầu tư thận trọng thích các lựa chọn rủi ro thấp như trái phiếu chính phủ hơn cổ phiếu biến động.
Trước khi tung sản phẩm ra thị trường quốc tế, ban điều hành dành nhiều tháng lập kế hoạch chiến lược dài hạn.
Khách hàng muốn giao dịch cổ phiếu hoặc cần tư vấn giao dịch có thể liên hệ bộ phận môi giới của ngân hàng.
Quỹ đầu tư gom vốn từ nhiều nhà đầu tư cá nhân và tổ chức để mua danh mục cổ phiếu, trái phiếu đa dạng.
Biến động của thị trường chứng khoán quốc gia có thể chịu ảnh hưởng mạnh từ thay đổi lãi suất và chính sách kinh tế.
Doanh nghiệp quyết định phát hành trái phiếu doanh nghiệp mới để huy động vốn cho dự án mở rộng nhà máy sắp tới.
Để thu hút nhà đầu tư cổ phần mới và có vốn dài hạn, hội đồng quản trị biểu quyết phát hành cổ phiếu ra công chúng.
Cung tiền tăng quá mức có thể gây lạm phát nếu tăng nhanh hơn sản lượng thực của nền kinh tế.
Duy trì ổn định giá cả là mục tiêu chính của cơ quan quản lý tiền tệ, nhằm tránh giá biến động mạnh và bảo vệ sức mua.
## c5
Ngân hàng thường trả thù lao cho nhân viên vì công việc của họ.
Từ gần nghĩa nhất với "underwrite" (bảo lãnh) khi nói về bảo đảm tài chính là "back".
Động từ có nghĩa "hạn chế hoặc kiểm soát điều gì đó" là curb.
Từ gần như trái nghĩa với "curb" (kiềm chế) là encourage (khuyến khích).
Ngân hàng thương mại phải giữ một lượng tiền khả dụng nhất định để đáp ứng nhu cầu rút tiền hằng ngày của khách hàng.
Khi ngân hàng trung ương áp dụng chính sách thắt chặt, lượng tiền mặt lưu thông thường giảm hoặc tăng chậm lại.
Mục tiêu chính của chính sách thắt chặt là làm chậm nền kinh tế tăng trưởng quá nhanh và giảm lạm phát cao.
Khi cảnh sát và tòa án quyết định chính thức buộc tội ai đó, họ truy tố người đó.
Thuật ngữ chỉ tổ chức tài chính chủ chốt quản lý tiền tệ, cung tiền và lãi suất của một quốc gia là ngân hàng trung ương.
Khi nền kinh tế gặp khủng hoảng nghiêm trọng, chính phủ có thể áp dụng các biện pháp mạnh để ổn định thị trường.
Các nhà kinh tế và giới phê bình tài chính thường bày tỏ lo ngại về tác động dài hạn của lạm phát cao.
Cơ quan quản lý tiền tệ chịu trách nhiệm điều tiết ngân hàng thương mại và duy trì ổn định tài chính quốc gia.
## a1
Ngân hàng đưa ra gói thù lao hấp dẫn gồm lương cơ bản, thưởng và quyền mua cổ phiếu. (Sau tính từ "generous", trước "package" cần danh từ: remuneration.)
Nhiều nhà kinh tế cho rằng ngân hàng trung ương nên hành động quyết liệt hơn để kiểm soát giá cả. (Bổ nghĩa cho động từ "act" cần trạng từ: drastically.)
Trước khi duyệt khoản vay, ngân hàng kiểm tra kỹ mức độ tín nhiệm tín dụng của người nộp đơn. (Sau "the" cần danh từ: creditworthiness.)
Quỹ hưu trí đầu tư theo cách thận trọng, chủ yếu vào trái phiếu chính phủ. (Trước danh từ "approach" cần tính từ: conservative.)
Cựu giám đốc bị truy tố tội trốn thuế năm ngoái. (Bị động "was + V3": indicted.)
Giá hàng hóa cơ bản biến động rất mạnh nên có thể thay đổi đột ngột chỉ trong một ngày. (Sau "are highly" cần tính từ: volatile.)
Chính phủ ban hành luật mới để quản lý ngành ngân hàng chặt chẽ hơn. (Sau "to" cần động từ nguyên mẫu: regulate.)
Khoản vay sẽ được trả dần trong 20 năm bằng các khoản trả hằng tháng bằng nhau. (Bị động "will be + V3": amortized.)
Gia đình mất nhà sau khi ngân hàng bắt đầu thủ tục tịch biên. (Cụm danh từ "foreclosure proceedings".)
Đồng tiền yếu đi khiến hàng xuất khẩu của một nước cạnh tranh hơn trên thị trường nước ngoài. (Sau "more" cần tính từ: competitive.)
Ngay cả trong khủng hoảng, ngân hàng vẫn có khả năng thanh toán, nghĩa là trả được mọi khoản nợ. (Sau "remained" cần tính từ: solvent.)
Tài sản được một chuyên gia độc lập thẩm định giá 250.000 đô la. (Bị động "was + V3": appraised.)
Lạm phát cao làm giảm sức mua của đồng tiền. (Cụm cố định "purchasing power".)
Hai ngân hàng công bố kế hoạch sáp nhập vào năm sau để tạo ra bên cho vay lớn nhất cả nước. (Sau "plans to" cần động từ nguyên mẫu: merge.)
## a2
Trong câu "Chính phủ bảo lãnh khoản vay", từ "backs" gần nghĩa nhất với "guarantees" (bảo đảm).
Từ trái nghĩa với "deficit" (thâm hụt) là "surplus" (thặng dư).
Từ trái nghĩa với "contractionary" (thắt chặt) khi nói về chính sách tiền tệ là "expansionary" (mở rộng).
"Tăng trưởng năm nay trì trệ." Từ "sluggish" gần nghĩa nhất với "slow" (chậm).
Cụm có nghĩa giống "in the black" là "making a profit" (đang có lãi, số dư dương).
Từ gần nghĩa nhất với "remunerate" là "pay" (trả tiền, trả thù lao).
"Công ty đã phá sản." Nghĩa là công ty không thể trả được các khoản nợ.
Trái nghĩa với "chỉ báo dẫn dắt" (leading) là "chỉ báo trễ" (lagging).
Trong "các biện pháp mới để kiềm chế lạm phát", từ "curb" gần nghĩa nhất với "restrain" (kìm hãm).
"Nhà đầu tư nên tránh các quyết định vội vàng." Từ "hasty" gần nghĩa nhất với "rushed" (hấp tấp).
Cặp từ trái nghĩa là debit – credit (ghi nợ – ghi có).
"Liquidity" (tính thanh khoản) là mức độ dễ dàng chuyển một tài sản thành tiền mặt.
"Solvency" (khả năng thanh toán) là khả năng của công ty trả mọi khoản nợ dài hạn.
Từ gần nghĩa nhất với "appraisal" (thẩm định) là "valuation" (định giá).
## a3
Khách hàng đăng ký vay tiêu dùng cá nhân để trả học phí (apply for).
Mọi ngân hàng phải tuân thủ các quy định chống rửa tiền (comply with).
Quy định mới nhằm ngăn các ngân hàng chấp nhận rủi ro quá mức (prevent … from).
Công ty vỡ nợ khoản vay sau khi doanh số sụp đổ (default on).
Công ty dự định huy động vốn bằng cách bán trái phiếu mới (raise capital).
Tháng trước ngân hàng trung ương tăng lãi suất 0,5% để chống lạm phát (raise – raised: ngoại động từ có tân ngữ).
Người vay mất việc và không theo kịp các khoản trả nợ thế chấp (keep up with).
Nhà xuất khẩu thường dùng hợp đồng kỳ hạn để phòng ngừa rủi ro tiền tệ (hedge against).
Séc ngân hàng được chi từ chính tiền của ngân hàng (drawn on).
Cô ấy muốn trả hết khoản vay mua xe sớm để tiết kiệm tiền lãi (pay off = trả hết).
Người quản lý bị cáo buộc che giấu khoản lỗ với cổ đông (accused of).
Chính phủ quyết định giải cứu ngân hàng đang sụp đổ để bảo vệ người gửi tiền (bail out).
Khách hàng có thể vay thế chấp tới 70% giá trị tài sản (take out a mortgage).
Số tiền bạn có thể vay phụ thuộc vào thu nhập và lịch sử tín dụng (depend on).
Ngân hàng thu phí 1% trên mỗi lần chuyển tiền quốc tế (a fee on sth).
## a4
Tiền thuê nhà của khách hàng giống nhau mỗi tháng còn hóa đơn điện thay đổi. Cô ấy nên trả tiền thuê bằng lệnh chi định kỳ và tiền điện bằng lệnh ghi nợ trực tiếp.
Nếu giá mua EUR/USD là 1,0848 và giá bán là 1,0852 thì spread là 0,0004 (1,0852 − 1,0848).
Du khách dùng đô la Mỹ mua euro của ngân hàng (EUR/USD). Ngân hàng bán euro nên dùng giá bán (ask).
Ví dụ về rủi ro vận hành: lỗi máy tính làm ngừng mọi giao dịch thanh toán trực tuyến trong một ngày.
Ví dụ về rủi ro tín dụng: một công ty không trả được khoản vay ngân hàng.
Khi muốn hạ nhiệt nền kinh tế quá nóng, ngân hàng trung ương nhiều khả năng sẽ tăng lãi suất.
Thất nghiệp thường tăng vài tháng sau khi suy thoái bắt đầu, vì vậy nó là chỉ báo trễ.
Khoản trả hằng tháng của chủ nhà tăng vì lãi suất thị trường tăng. Khoản vay của cô ấy có lãi suất thả nổi.
Công ty giữ lại 2 triệu đô la lợi nhuận để xây nhà máy mới thay vì trả cổ tức. Khoản tiền này là lợi nhuận giữ lại.
GDP bao gồm giá trị ô tô do một nhà máy vốn Hàn Quốc sản xuất tại Việt Nam (GDP tính theo lãnh thổ).
Tình huống dễ dẫn đến rút tiền ồ ạt nhất: tin đồn lan ra rằng ngân hàng sắp sụp đổ.
Người vay ngừng trả nợ khoản vay có bảo đảm có thể mất tài sản thế chấp.
Một doanh nghiệp gia đình bán cổ phiếu ra công chúng lần đầu tiên. Đây gọi là IPO.
Một ngân hàng ở thị trấn nhỏ thuộc sở hữu của người gửi tiền, không phải cổ đông bên ngoài. Nhiều khả năng đó là ngân hàng tiết kiệm tương hỗ.
Một doanh nghiệp xuất khẩu Việt Nam sẽ nhận đô la Mỹ sau ba tháng và lo đô la mất giá. Để giảm rủi ro, họ có thể phòng ngừa bằng hợp đồng kỳ hạn.
`;

/* Xếp chữ (bộ của lớp): dịch câu hoàn chỉnh. Bộ tự tạo dùng bản dịch câu ví dụ ở VI_RAW.voc */
VI_RAW.spell = `
## s1
Đô la Mỹ, yên và euro là các loại tiền tệ.
A: Bạn có tài khoản ngân hàng không? B: Có, tôi giao dịch với Ngân hàng Scotland.
Lương tháng được trả cho nhân viên hằng tháng.
Thủ tục pháp lý thu giữ tài sản sau khi người vay không trả nợ thế chấp gọi là tịch biên.
Một số người vay phải mua bảo hiểm khoản vay thế chấp để bảo vệ bên cho vay trước một số tổn thất.
Ngân hàng đưa ra lãi suất rất cao. Mức lãi suất cực kỳ cao (steep).
Điểm (points) của khoản vay thế chấp là phí trả cho bên cho vay, thường tính theo phần trăm số tiền vay.
Người vay phải trả phí khởi tạo khoản vay khi khoản vay thế chấp được thu xếp.
Ở Anh, building society là tổ chức tài chính nhận tiền tiết kiệm và cho thành viên vay.
Ngân hàng đầu tư giúp các công ty huy động vốn và tư vấn sáp nhập, mua lại.
Ngân hàng tài trợ cho việc xây dựng một tòa nhà văn phòng mới.
Nếu một người tiêu nhiều tiền hơn số có trong tài khoản, tài khoản của họ bị âm (in the red).
Công ty có số dư dương và không thua lỗ được gọi là đang có lãi (in the black).
Ngân hàng sẽ ghi nợ (trừ tiền) tài khoản khách hàng khi tiền được rút ra.
Ngân hàng đồng ý ghi có khoản hoàn tiền vào tài khoản khách hàng.
Ngân hàng thẩm định giá tài sản để xác định giá trị thị trường.
Ngân hàng thu phí khởi tạo khoản vay để xử lý và thiết lập khoản vay mới.
## s2
Cổ đông phổ thông thường có quyền biểu quyết đối với các quyết định quan trọng của công ty.
Dồn hết tiền tiết kiệm vào tiền mã hóa hoặc công ty khởi nghiệp chưa được kiểm chứng là rất rủi ro.
Tập đoàn lớn đã hoàn tất việc mua lại đối thủ nhỏ hơn để mở rộng thị phần ở châu Á.
Một chuyên viên phân tích tài chính cấp cao công bố báo cáo đánh giá lợi nhuận quý của công ty.
Nhà đầu tư mua cổ phiếu công ty để sở hữu một phần doanh nghiệp và có thể nhận cổ tức.
Ngân hàng trung ương điều hành chính sách tiền tệ quốc gia và quản lý lãi suất.
Ngân hàng kiểm tra khả năng tài chính của khách hàng trước khi duyệt khoản vay.
Ngân hàng từ chối đề nghị thâu tóm vì mức giá đưa ra thấp hơn nhiều so với giá trị thị trường của công ty mục tiêu.
Khách hàng có thể nhận lãi suất cao hơn khi gửi tiết kiệm có kỳ hạn trong một thời gian cố định.
Thrift (tổ chức tiết kiệm – cho vay) giúp cá nhân quản lý tài chính khôn ngoan và tiết kiệm cho các khoản đầu tư sau này.
Ngân hàng yêu cầu nhà thầu cung cấp báo cáo tài chính trước khi duyệt khoản vay cho dự án xây dựng.
Trái phiếu có lợi suất cao hơn tài khoản tiết kiệm nên hấp dẫn nhà đầu tư hơn.
Ngân hàng thường bảo lãnh các khoản vay cho doanh nghiệp nhỏ.
Ngân hàng trung ương tăng lãi suất để kiềm chế lạm phát.
Những người chỉ ra khuyết điểm hoặc phản đối các chính sách kinh tế là những nhà phê bình.
Chính phủ đã áp dụng các biện pháp mạnh tay, có tác động nghiêm trọng và cực đoan.
Ngân hàng quốc gia điều tiết hệ thống tiền tệ đôi khi được gọi là ngân hàng dự trữ.
`;

/* Điền từ: bản dịch cả đoạn (đã điền đáp án) */
VI_RAW.gap = `
## g1
Nhiều công ty phải tính lại kế hoạch khi lạm phát tăng làm chi phí của họ tăng theo. Các doanh nghiệp nhỏ cần được hỗ trợ để duy trì hoạt động kinh doanh hằng ngày, nhưng khả năng tiếp cận tín dụng bị hạn chế. Các ngân hàng cố gắng tài trợ cho một số dự án để giúp các doanh nghiệp này ổn định. Một số chủ doanh nghiệp quyết định điều chỉnh ngân sách để tránh chi tiêu quá mức. Khi các khoản thanh toán định kỳ tăng lên, giữ dòng tiền ổn định trở thành ưu tiên hàng đầu.
## g2
Chúng tôi là ngân hàng đầy đủ dịch vụ, cung cấp sản phẩm cho cả khách hàng lớn và nhỏ. Với những người thường xuyên gửi và rút tiền, chúng tôi đề xuất mở tài khoản vãng lai tại ngân hàng. Bạn có thể nhận lương qua chuyển khoản trực tiếp và thanh toán hóa đơn bằng lệnh ghi nợ trực tiếp. Với thẻ ngân hàng, bạn có thể rút tiền tại cây ATM ở mọi nơi, mọi lúc. Bạn cũng có thể in sao kê tài khoản từ máy tại ngân hàng để biết trong tài khoản còn bao nhiêu tiền.
## g3
Để mở tài khoản tiết kiệm, khách hàng mới trước tiên điền đơn mở tài khoản và xuất trình chứng minh nhân dân. Ngân hàng giải thích rằng cần duy trì số dư tối thiểu 100 đô la; nếu không sẽ bị thu phí duy trì tài khoản hằng tháng. Mỗi lần nộp tiền, cô ấy điền phiếu gửi tiền và nhận biên lai giao dịch làm bằng chứng. Cuối mỗi tháng, cô ấy xem sao kê tài khoản để biết số dư và tiền lãi đã nhận được.
## g4
Minh và Lan muốn mua căn hộ đầu tiên. Họ đã tiết kiệm đủ để trả trước 20%, và ngân hàng sẽ cho vay phần còn lại qua khoản vay thế chấp 25 năm. Trước khi duyệt khoản vay, bên cho vay tổ chức thẩm định giá để ước tính giá trị thị trường của căn hộ – tài sản sẽ được dùng làm tài sản thế chấp. Hai vợ chồng chọn lãi suất cố định để khoản trả hằng tháng không đổi. Họ cũng phải trả chi phí hoàn tất giao dịch trước khi nhận chìa khóa.
## g5
Khi chỉ số giá tiêu dùng tăng hơn 6% vào năm ngoái, ngân hàng trung ương quyết định hành động. Ngân hàng áp dụng chính sách thắt chặt và tăng lãi suất cơ bản. Chi phí vay cao hơn làm giảm cung tiền và khuyến khích các hộ gia đình tiết kiệm thay vì chi tiêu. Mục tiêu là khôi phục ổn định giá cả mà không đẩy nền kinh tế vào suy thoái.
## g6
Năm 2008, tin đồn về nợ xấu đã gây ra làn sóng rút tiền ồ ạt ở nhiều ngân hàng khi người gửi tiền xếp hàng rút tiền tiết kiệm. Các ngân hàng đột ngột đối mặt rủi ro thanh khoản nghiêm trọng vì không thể chuyển tài sản thành tiền mặt đủ nhanh. Để ngăn khủng hoảng tài chính lan rộng, ngân hàng trung ương đóng vai trò người cho vay cuối cùng, và chính phủ quyết định giải cứu các tổ chức lớn nhất. Từ đó, bảo hiểm tiền gửi giúp người gửi tiền nhỏ yên tâm hơn.
## g7
Tại đại hội cổ đông thường niên, cổ đông dùng quyền biểu quyết để thông qua kế hoạch của hội đồng quản trị. Công ty đạt lợi nhuận kỷ lục, nhưng thay vì trả cổ tức lớn, công ty giữ phần lớn số tiền làm lợi nhuận giữ lại. Các giám đốc giải thích rằng khoản tiền này sẽ dùng để xây nhà máy mới và tăng vốn chủ sở hữu. Các nhà phân tích tin rằng quyết định này sẽ hỗ trợ giá cổ phiếu về lâu dài.
## g8
Mọi ngân hàng đều đối mặt nhiều loại rủi ro. Rủi ro tín dụng phát sinh khi người vay vỡ nợ. Sự cố máy tính hoặc lỗi của con người tạo ra rủi ro vận hành. Ngân hàng cũng phải chống tội phạm tài chính: tội phạm gửi email lừa đảo (phishing) để đánh cắp mật khẩu, trong khi những kẻ khác rửa tiền để che giấu nguồn gốc tiền bất hợp pháp.
## g9
Một doanh nghiệp Việt Nam xuất khẩu cà phê – một mặt hàng có giá trị – đồng ý bán 20 tấn cho người mua ở Đức. Để giảm rủi ro thanh toán, nhà xuất khẩu đề nghị ngân hàng của bên nhập khẩu phát hành thư tín dụng, để ngân hàng thanh toán ngay khi xuất trình chứng từ giao hàng. Vì giá tính bằng euro, nhà xuất khẩu cũng dùng hợp đồng kỳ hạn để phòng ngừa biến động tỷ giá. Nhờ tự do hóa thương mại, giờ đây ít rào cản thương mại làm chậm việc lưu chuyển hàng hóa hơn.
## g10
Hằng năm, phòng tài chính lập ngân sách tổng thể gộp kế hoạch của mọi phòng ban. Ngân sách hoạt động bao gồm lương, tiền thuê và các chi phí chung khác, còn ngân sách tiền mặt cho biết khi nào công ty có thể thiếu tiền. Dự báo doanh số chính xác là điều thiết yếu, vì trong thời kỳ kinh tế suy giảm, doanh thu có thể giảm rất nhanh.
## g11
Một công ty công nghệ tăng trưởng nhanh muốn huy động vốn để mở rộng ra toàn cầu. Với sự hỗ trợ của một ngân hàng đầu tư, công ty quyết định phát hành cổ phiếu ra công chúng lần đầu qua đợt IPO. Bộ phận bảo lãnh phát hành của ngân hàng đánh giá rủi ro và bảo đảm việc bán số chứng khoán mới.
## g12
Các nhà kinh tế theo dõi nhiều tín hiệu. Giấy phép xây dựng và số nhà khởi công là chỉ báo dẫn dắt vì chúng thay đổi trước nền kinh tế, còn thất nghiệp là chỉ báo trễ. Khi giá giảm trong thời gian dài, giảm phát có thể khiến người dân ngừng chi tiêu. Tệ hơn nữa là đình lạm, khi lạm phát cao đi kèm tăng trưởng chậm. GDP tăng trưởng mạnh với mức biến động thấp thường có nghĩa là kinh tế ổn định.
`;

/* Reading: dòng đầu = bản dịch bài đọc, 5 dòng sau = bản dịch 5 câu nhận định */
VI_RAW.read = `
## rd1
Khi bắt đầu công việc đầu tiên, Hoa đến một ngân hàng bán lẻ để mở hai tài khoản. Nhân viên tư vấn đề xuất tài khoản vãng lai cho các khoản thanh toán hằng ngày. Chủ lao động sẽ chuyển lương thẳng vào tài khoản này qua chuyển khoản trực tiếp, và cô có thể lập lệnh chi định kỳ để trả cùng một số tiền thuê nhà mỗi tháng. Với các hóa đơn thay đổi theo tháng như tiền điện, nhân viên khuyên dùng lệnh ghi nợ trực tiếp. ¶ Hoa cũng mở tài khoản tiết kiệm. Tài khoản này có lãi suất cao hơn tài khoản vãng lai, nhưng cô phải giữ số dư tối thiểu 200 đô la; nếu thấp hơn sẽ bị thu phí duy trì 3 đô la mỗi tháng. Cuối cùng, nhân viên dặn cô đừng tiêu quá số tiền mình có, vì mỗi lần thấu chi mất 25 đô la, và séc bị trả về do không đủ số dư cũng bị tính phí.
Hoa mở tài khoản tại một ngân hàng đầu tư.
Lương của Hoa sẽ được chuyển vào tài khoản vãng lai qua chuyển khoản trực tiếp.
Lệnh chi định kỳ là cách tốt nhất để trả hóa đơn có số tiền thay đổi mỗi tháng.
Tài khoản tiết kiệm trả lãi nhiều hơn tài khoản vãng lai.
Hoa bị tính 25 đô la mỗi lần tiêu nhiều hơn số tiền có trong tài khoản.
## rd2
Khoản vay thế chấp là khoản vay dài hạn dùng để mua bất động sản, và chính bất động sản đó là tài sản thế chấp. Hầu hết bên cho vay yêu cầu trả trước khoảng 20% giá mua. Người trả trước ít hơn mức này thường phải mua bảo hiểm khoản vay thế chấp, loại bảo hiểm bảo vệ bên cho vay – chứ không phải người vay – nếu khoản vay không được trả. Trước khi duyệt khoản vay, bên cho vay yêu cầu thẩm định giá độc lập căn nhà. ¶ Người vay có thể chọn lãi suất cố định, giữ nguyên suốt kỳ hạn, hoặc lãi suất thả nổi, có thể thay đổi theo thị trường. Một số người vay trả điểm (points) khi hoàn tất giao dịch để giảm lãi suất. Mỗi khoản trả hằng tháng gồm cả tiền lãi và một phần tiền gốc, nên khoản vay được trả dần. Nếu người vay ngừng trả trong vài tháng, bên cho vay có thể tịch biên và bán tài sản.
Căn nhà được mua đóng vai trò tài sản thế chấp cho khoản vay.
Bảo hiểm khoản vay thế chấp bảo vệ người vay nếu họ không trả được nợ.
Việc thẩm định giá được thực hiện sau khi khoản vay đã được duyệt.
Trả điểm (points) có thể giảm lãi suất khoản vay thế chấp.
Khoản trả hằng tháng chỉ bao gồm tiền lãi.
## rd3
Ngân hàng trung ương, đôi khi gọi là ngân hàng dự trữ hay cơ quan quản lý tiền tệ, độc quyền phát hành tiền của một quốc gia. Ngày nay hầu hết các đồng tiền là tiền pháp định: chúng không được bảo đảm bằng vàng mà được chấp nhận vì luật quy định chúng là phương tiện thanh toán hợp pháp. ¶ Mục tiêu chính của ngân hàng trung ương là ổn định giá cả. Khi chỉ số giá tiêu dùng tăng quá nhanh, ngân hàng có thể áp dụng chính sách thắt chặt, tăng lãi suất để kiềm chế lạm phát và giảm cung tiền. Khi nền kinh tế trì trệ, ngân hàng làm ngược lại và theo đuổi chính sách mở rộng. Ngân hàng trung ương cũng yêu cầu các ngân hàng thương mại giữ một phần tiền gửi làm dự trữ, và trong khủng hoảng, nó đóng vai trò người cho vay cuối cùng, cho các ngân hàng không thể vay vốn ngắn hạn ở nơi khác vay tiền.
Chỉ ngân hàng trung ương được phép phát hành tiền quốc gia.
Tiền pháp định có giá trị vì có thể đổi ra vàng.
Chính sách thắt chặt bao gồm việc giảm lãi suất.
Chính sách mở rộng được dùng khi tăng trưởng kinh tế yếu.
Với vai trò người cho vay cuối cùng, ngân hàng trung ương cho vay các ngân hàng không thể vay vốn ngắn hạn ở nơi khác.
## rd4
Rút tiền ồ ạt xảy ra khi nhiều người gửi tiền cùng lúc cố rút tiền vì sợ ngân hàng sụp đổ. Vì ngân hàng cho vay phần lớn tiền gửi không kỳ hạn, ngay cả một ngân hàng lành mạnh cũng không thể trả cho tất cả mọi người cùng lúc. Trước đây, tin đồn hay sự sụp đổ chứng khoán có thể nhanh chóng biến thành hoảng loạn ngân hàng lan từ thành phố này sang thành phố khác, và chính phủ đôi khi tuyên bố đình chỉ khả năng chuyển đổi, tạm thời từ chối đổi tiền giấy sang vàng. ¶ Hệ thống hiện đại dựa vào biện pháp phòng ngừa rủi ro hệ thống. Bảo hiểm tiền gửi bảo đảm tiền của người gửi nhỏ, nên họ ít có lý do đổ xô đến ngân hàng, và ngân hàng trung ương có thể cho vay khẩn cấp. Tuy nhiên, những người chỉ trích cho rằng nếu chính phủ luôn giải cứu ngân hàng lớn, các nhà quản lý có thể đưa ra quyết định vội vàng, mạo hiểm vì trông chờ được cứu.
Rút tiền ồ ạt có thể gây khó khăn ngay cả với ngân hàng có tài chính lành mạnh.
Ngân hàng giữ toàn bộ tiền gửi không kỳ hạn dưới dạng tiền mặt.
Khi đình chỉ khả năng chuyển đổi, tiền giấy không thể đổi sang vàng trong một khoảng thời gian.
Bảo hiểm tiền gửi khuyến khích người gửi nhỏ rút tiền nhanh chóng.
Những người chỉ trích tin rằng các gói giải cứu có thể khuyến khích hành vi mạo hiểm của nhà quản lý ngân hàng.
## rd5
Ngân hàng kiếm tiền bằng cách chấp nhận rủi ro, nhưng phải quản lý rủi ro cẩn thận. Rủi ro tín dụng là nguy cơ người vay vỡ nợ, không trả được gốc và lãi. Rủi ro thị trường đến từ biến động giá: ví dụ khi ngân hàng trung ương tăng lãi suất, giá trị trái phiếu ngân hàng nắm giữ có thể giảm. Rủi ro thanh khoản là nguy cơ không có đủ tiền mặt để đáp ứng nghĩa vụ khi đến hạn. Rủi ro vận hành phát sinh từ sự cố của hệ thống, quy trình hoặc con người, như hỏng máy tính, còn rủi ro hành vi là việc đối xử không công bằng với khách hàng. ¶ Ngân hàng cũng là mục tiêu của tội phạm tài chính. Email lừa đảo (phishing) lừa khách hàng tiết lộ mật khẩu, và tội phạm rửa tiền để che giấu nguồn gốc tiền bất hợp pháp. Cơ quan quản lý phạt nặng các ngân hàng có hệ thống kiểm soát yếu.
Rủi ro tín dụng gắn với việc người vay không trả được nợ.
Lãi suất tăng có thể làm giảm giá trị trái phiếu mà ngân hàng sở hữu.
Rủi ro thanh khoản là việc đối xử không công bằng với khách hàng cá nhân.
Hỏng máy tính là một ví dụ về rủi ro thị trường.
Cơ quan quản lý có thể phạt các ngân hàng có hệ thống kiểm soát yếu.
## rd6
Khác với ngân hàng bán lẻ phục vụ người tiêu dùng thông thường, ngân hàng đầu tư chủ yếu làm việc với các công ty lớn và chính phủ. Một trong những dịch vụ chính là bảo lãnh phát hành: khi công ty muốn huy động vốn, ngân hàng đánh giá rủi ro, định giá và bảo đảm bán được số cổ phiếu mới. Lần đầu một công ty tư nhân bán cổ phiếu ra công chúng gọi là phát hành lần đầu ra công chúng (IPO). ¶ Sau IPO, nhà đầu tư có thể mua bán cổ phiếu trên thị trường chứng khoán, và người nắm cổ phiếu phổ thông thường có quyền biểu quyết. Ngân hàng đầu tư cũng tư vấn sáp nhập và mua lại, và bộ phận môi giới thực hiện lệnh giao dịch cho khách hàng. Vì các hoạt động này rủi ro hơn cho vay thông thường, nhiều nước yêu cầu ngân hàng tách chúng sang một công ty chứng khoán liên kết riêng.
Ngân hàng đầu tư chủ yếu phục vụ người tiêu dùng cá nhân.
Khi bảo lãnh phát hành, ngân hàng bảo đảm bán được cổ phiếu mới.
IPO diễn ra khi công ty bán cổ phiếu ra công chúng lần đầu tiên.
Người nắm cổ phiếu phổ thông thường không có quyền biểu quyết.
Một số nước yêu cầu tách hoạt động đầu tư sang một công ty chứng khoán liên kết riêng.
## rd7
Các nhà kinh tế dùng chỉ báo để đánh giá sức khỏe nền kinh tế. Chỉ báo dẫn dắt như giá cổ phiếu, giấy phép xây dựng và số nhà khởi công thường thay đổi trước toàn bộ nền kinh tế. Chỉ báo đồng thời như GDP và doanh số bán lẻ thay đổi cùng lúc, còn chỉ báo trễ như tỷ lệ thất nghiệp chỉ thay đổi sau khi nền kinh tế đã chuyển hướng. ¶ Trong suy thoái, chi tiêu tiêu dùng và đầu tư kinh doanh giảm, các công ty thông báo sa thải và nhiều doanh nghiệp nhỏ chật vật để tồn tại. Giảm phát – giá cả giảm chung – nghe có vẻ hấp dẫn nhưng có thể khiến tình hình tệ hơn: người tiêu dùng trì hoãn mua sắm vì chờ giá giảm thêm, và gánh nặng nợ thực tế tăng lên. Trường hợp tệ nhất là đình lạm, khi giá cả tiếp tục tăng trong khi tăng trưởng vẫn yếu và thất nghiệp cao.
Số nhà khởi công thường thay đổi trước toàn bộ nền kinh tế.
Tỷ lệ thất nghiệp là chỉ báo dẫn dắt.
Trong suy thoái, các công ty thường cắt giảm việc làm.
Giảm phát khuyến khích người tiêu dùng mua hàng ngay.
Đình lạm là sự kết hợp giữa giá cả tăng và tăng trưởng kinh tế yếu.
## rd8
Khi doanh số bắt đầu giảm trong thời kỳ kinh tế suy giảm, hội đồng quản trị của một nhà sản xuất đồ nội thất yêu cầu giám đốc tài chính rà soát ngân sách. Ngân sách tổng thể gộp kế hoạch của mọi phòng ban, nhưng giám đốc đặc biệt chú ý đến hai phần. Ngân sách hoạt động cho thấy chi phí chung như tiền thuê và điện nước đã tăng 12%, nên công ty chuyển đến văn phòng nhỏ hơn. ¶ Ngân sách tiền mặt, dự kiến các khoản thu và chi theo từng tháng, cho thấy công ty sẽ không đủ tiền mặt vào tháng Ba để trả nhà cung cấp. Vì vậy hội đồng quản trị hoãn mua thêm hàng tồn kho và quyết định giữ lợi nhuận năm nay trong công ty thay vì chia cổ tức. Giám đốc cũng cải thiện việc dự báo doanh số để nhà máy tránh sản xuất thừa và tồn đọng hàng không bán được.
Doanh số của công ty tăng trong thời kỳ suy giảm.
Tiền thuê và điện nước là ví dụ về chi phí chung.
Ngân sách tiền mặt cho thấy có thể thiếu tiền mặt vào tháng Ba.
Hội đồng quản trị quyết định trả cho cổ đông khoản cổ tức lớn hơn.
Dự báo tốt hơn nhằm ngăn công ty sản xuất quá nhiều hàng.
`;

/* Matching: "câu hỏi || câu trả lời" theo thứ tự cặp trong data.js */
VI_RAW.match = `
## m1
Làm thế nào để xác định phần lời của nhà giao dịch giữa giá mua và giá bán? || Bằng cách lấy tỷ giá nhà giao dịch bán đồng tiền yết giá trừ đi tỷ giá mà họ mua đồng tiền đó.
Anh/chị có thể giải thích ngân hàng trung ương đóng vai trò người cho vay cuối cùng thế nào trong khủng hoảng ngân hàng không? || Ngân hàng trung ương có thể cấp vốn khẩn cấp cho các tổ chức đủ điều kiện không thể vay vốn ngắn hạn từ các nguồn thông thường trên thị trường.
Anh/chị có muốn chúng tôi sắp xếp thẩm định giá trước khi dùng tài sản làm thế chấp cho khoản vay không? || Có, một ước tính độc lập về giá trị thị trường của căn nhà sẽ giúp xác định bên cho vay có thể cho vay bao nhiêu.
Vì sao năm tài chính này hội đồng quản trị quyết định giữ lại lợi nhuận thay vì chia cổ tức? || Giữ lợi nhuận trong doanh nghiệp sẽ tạo vốn để mở rộng thay vì phân phối cho cổ đông.
Có lẽ chúng ta nên lập ngân sách tiền mặt trước khi quyết định mua thêm hàng tồn kho trong thời kỳ kinh tế suy giảm này. || Đồng ý. Dự kiến các khoản thu và chi sẽ cho thấy chúng ta có trang trải được các nghĩa vụ sắp tới dù doanh thu giảm hay không.
Chính sách tiền tệ thắt chặt sẽ giúp khôi phục ổn định giá cả thế nào khi chỉ số giá tiêu dùng tăng nhanh? || Lãi suất cao hơn sẽ khuyến khích người dân tiết kiệm thay vì chi tiêu, giúp giảm áp lực lạm phát.
Sao chúng ta không tái cấp vốn khoản vay thế chấp hiện tại khi các bên cho vay đang đưa ra lãi suất cố định thấp hơn nhiều? || Tôi nghĩ điều đó đáng cân nhắc, nhất là nếu khoản tiền lãi giảm được lớn hơn chi phí làm khoản vay mới.
## m2
Anh/chị có thể kiểm tra số dư tài khoản giúp tôi không? || Chắc chắn rồi. Cho tôi xem thẻ ghi nợ và giấy tờ tùy thân trước nhé?
Anh/chị có muốn lập lệnh chi định kỳ để trả tiền thuê nhà không? || Vâng. Số tiền mỗi tháng như nhau nên như vậy sẽ tiện lợi.
Làm thế nào để tôi không phải trả phí duy trì tài khoản hằng tháng? || Chỉ cần giữ ít nhất số dư tối thiểu 200 đô la trong tài khoản.
Vì sao séc của tôi bị ngân hàng trả lại? || Rất tiếc, tài khoản của anh/chị không đủ số dư khi séc được xuất trình.
Có lẽ anh/chị nên gửi tiền tiết kiệm có kỳ hạn. || Ý hay đấy. Lãi suất cao hơn sẽ giúp tiền của tôi tăng nhanh hơn.
Tôi nên làm gì nếu mất thẻ ghi nợ? || Gọi ngay cho chúng tôi để khóa thẻ và bảo vệ tài khoản của anh/chị.
Tôi có cần điền phiếu rút tiền cho số tiền này không? || Vâng, và đưa phiếu cho giao dịch viên cùng với chứng minh nhân dân.
## m3
Chúng tôi cần trả trước bao nhiêu cho căn hộ này? || Thường khoảng 20% giá mua; nếu ít hơn, anh/chị sẽ cần mua bảo hiểm khoản vay thế chấp.
Anh/chị muốn lãi suất cố định hay lãi suất thả nổi? || Lãi suất cố định. Tôi muốn khoản trả hằng tháng không thay đổi.
Vì sao ngân hàng cần tài sản thế chấp cho khoản vay này? || Vì ngân hàng có thể bán tài sản để thu hồi tiền nếu người vay vỡ nợ.
Có phí phạt trả nợ trước hạn nếu tôi trả khoản vay sớm không? || Có, phí là 2% tiền gốc còn lại.
Sao chúng ta không trả hai điểm (points) khi hoàn tất giao dịch? || Điều đó hợp lý nếu chúng ta giữ căn nhà đủ lâu để lãi suất thấp hơn bù lại chi phí.
Chuyện gì xảy ra nếu người vay bỏ lỡ vài kỳ trả nợ hằng tháng? || Cuối cùng bên cho vay có thể tịch biên và bán tài sản.
Anh/chị có thể giải thích chi phí hoàn tất giao dịch gồm những gì không? || Chúng gồm các khoản phí như thẩm định giá, phí khởi tạo khoản vay và phí pháp lý.
## m4
Vì sao tháng trước ngân hàng trung ương tăng lãi suất? || Để kiềm chế lạm phát, vốn đã cao hơn nhiều so với mục tiêu.
Anh/chị có thể giải thích tiền pháp định là gì không? || Đó là tiền không được bảo đảm bằng vàng nhưng được chấp nhận vì luật quy định là phương tiện thanh toán hợp pháp.
Bảo hiểm tiền gửi giúp ngăn rút tiền ồ ạt như thế nào? || Người gửi tiền biết tiền của mình được bảo vệ nên không có lý do đổ xô đi rút.
Chính phủ có nên giải cứu ngân hàng đang sụp đổ không? || Có thể, nhưng những người chỉ trích cảnh báo việc giải cứu có thể khuyến khích ngân hàng khác chấp nhận rủi ro vội vàng.
Thuật ngữ đình lạm (stagflation) nói về điều gì? || Tình trạng giá cả tiếp tục tăng trong khi tăng trưởng yếu và thất nghiệp cao.
Chính sách mở rộng có giúp được nền kinh tế đang trì trệ không? || Có, lãi suất thấp hơn sẽ làm việc vay rẻ hơn và khuyến khích doanh nghiệp đầu tư.
Vì sao số nhà khởi công được gọi là chỉ báo dẫn dắt? || Vì chúng thường tăng hoặc giảm trước phần còn lại của nền kinh tế.
## m5
Vì sao hai công ty đồng ý sáp nhập? || Họ tin rằng hợp nhất hoạt động sẽ cắt giảm chi phí và củng cố vị thế trên thị trường.
Công ty sẽ huy động vốn để mở rộng bằng cách nào? || Công ty dự định phát hành cổ phiếu mới qua đợt IPO vào mùa xuân tới.
Anh/chị có muốn tôi đa dạng hóa danh mục đầu tư cho anh/chị không? || Vâng. Phân bổ tiền vào cổ phiếu, trái phiếu và bất động sản sẽ giảm rủi ro cho tôi.
Vì sao nhà xuất khẩu yêu cầu thư tín dụng? || Nó bảo đảm ngân hàng của bên nhập khẩu sẽ thanh toán khi xuất trình chứng từ giao hàng.
Ngân hàng nên làm gì để chống rửa tiền? || Theo dõi các giao dịch chuyển tiền đáng ngờ và báo cáo cho cơ quan chức năng.
Chúng ta hãy phòng ngừa rủi ro biến động tỷ giá đi. || Đồng ý. Hợp đồng kỳ hạn sẽ bảo vệ lợi nhuận của chúng ta nếu đồng euro mất giá.
Kiểm toán viên xác định công ty có hoạt động liên tục hay không bằng cách nào? || Họ kiểm tra xem công ty có đủ nguồn lực để tiếp tục hoạt động trong tương lai gần hay không.
`;

/*END*/
