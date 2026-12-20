export const studies = [
  {
    id: "pdhkey", name: "PDHKey",
    title: ["When a keystroke means two things", "Khi một phím có hai nghĩa"],
    problem: [
      "In Telex, the second a in aa turns the pair into â. That shortcut is convenient until the next word is English or a variable name. A person writing a README in Vietnamese should be able to paste a function signature and keep typing without changing modes for every word.",
      "Trong Telex, hai chữ a liên tiếp tạo thành â. Quy tắc rất tiện cho tiếng Việt nhưng có thể làm sai từ tiếng Anh hoặc tên biến. Người viết tài liệu kỹ thuật cần chuyển qua lại giữa các ngôn ngữ ngay trong một câu.",
    ],
    design: [
      "PDHKey keeps the original keystrokes available while composing a syllable. At a word boundary it can restore an English word or identifier, such as getElementById. A separate output setting controls whether the result is Unicode, TCVN3 or VNI Windows.",
      "PDHKey giữ lại chuỗi phím gốc trong lúc ghép âm tiết. Khi kết thúc từ, bộ gõ có thể khôi phục từ tiếng Anh hoặc định danh như getElementById. Cài đặt đầu ra cho phép chọn Unicode, TCVN3 hoặc VNI Windows.",
    ],
    example: [
      "The tricky case is undo. With repeated keys, aa produces â and aaa returns aa. Deleting the last input must respect the composition history. Testing both directions catches mistakes that a list of final words would miss.",
      "Ca khó là hoàn tác. Gõ aa được â, gõ aaa lại được aa. Khi xóa phím cuối, bộ gõ cần xét lịch sử ghép chữ. Kiểm tra cả chiều gõ lẫn chiều xóa giúp phát hiện lỗi mà danh sách từ hoàn chỉnh dễ bỏ sót.",
    ],
  },
  {
    id: "personal-tutor", name: "Personal Tutor",
    title: ["From a lesson to a tuition summary", "Từ một buổi dạy đến bảng học phí"],
    problem: [
      "A weekly calendar says when a lesson should happen. A parent needs to know which lessons actually happened. Rescheduling a class makes those two lists diverge, especially when attendance lives in a separate spreadsheet.",
      "Thời khóa biểu cho biết lúc nào dự kiến dạy. Phụ huynh cần biết những buổi nào đã học thật. Khi đổi lịch, hai danh sách rất dễ lệch nhau nếu điểm danh nằm trong một bảng tính riêng.",
    ],
    design: [
      "Personal Tutor combines university classes and tutoring on one calendar. Checking in a lesson supplies the record used for tuition. Local storage keeps the workflow usable offline, with Supabase available for sync. Capacitor packages the React interface for Android.",
      "Personal Tutor đặt lịch học đại học và lịch dạy thêm trên cùng một lịch. Điểm danh tạo dữ liệu tính học phí. Ứng dụng lưu dữ liệu trên thiết bị để dùng ngoại tuyến, hỗ trợ đồng bộ qua Supabase và dùng Capacitor để đóng gói giao diện React cho Android.",
    ],
    example: [
      "Consider four planned lessons and one cancellation. Three completed sessions at 200,000 VND each give a total of 600,000 VND. The monthly message can list the dates alongside a VietQR code, so the recipient can check the calculation before paying.",
      "Ví dụ có bốn buổi dự kiến và một buổi hủy. Ba buổi đã học với đơn giá 200.000 đồng cho ra tổng 600.000 đồng. Tin nhắn cuối tháng có thể liệt kê từng ngày học kèm mã VietQR để phụ huynh đối chiếu trước khi thanh toán.",
    ],
  },
  {
    id: "gia-lo", name: "Gia Lô",
    title: ["One message history, two interfaces", "Hai giao diện chung một lịch sử tin nhắn"],
    problem: [
      "A terminal is a convenient place to search a conversation while coding. Opening a document or printing a photo is easier in a desktop window. Moving between the two should preserve access to the same account history.",
      "Khi lập trình, tìm một tin nhắn từ terminal khá tiện. Đọc tài liệu hoặc in ảnh lại dễ hơn trong cửa sổ đồ họa. Chuyển giao diện vẫn cần truy cập được lịch sử của cùng một tài khoản.",
    ],
    design: [
      "Gia Lô pairs an egui desktop client with a ratatui terminal interface. A local SQLite history for each account lets searches use messages already stored on the machine. The desktop interface adds PDF and SVG previews and image printing.",
      "Gia Lô kết hợp ứng dụng desktop dùng egui và giao diện dòng lệnh dùng ratatui. Mỗi tài khoản có lịch sử SQLite riêng để tìm các tin đã lưu trên máy. Bản desktop còn xem trước PDF, SVG và in ảnh trực tiếp.",
    ],
    example: [
      "A useful boundary is the last successful sync. A search on an offline laptop can return an earlier message, while a new reply still needs a network connection. Showing that distinction keeps an empty search from implying a conversation never existed.",
      "Mốc quan trọng là lần đồng bộ thành công gần nhất. Khi mất mạng, máy vẫn tìm được tin đã lưu, còn phản hồi mới cần có kết nối. Phân biệt hai trạng thái giúp tránh hiểu nhầm rằng kết quả trống nghĩa là cuộc trò chuyện chưa từng tồn tại.",
    ],
  },
  {
    id: "pdh-cut", name: "PDH Cut",
    title: ["Editing video on the device", "Dựng video ngay trên thiết bị"],
    problem: [
      "A caption pass can involve long recordings and repeated timing edits. Uploading a new export for every change would add a network dependency to a task that can run on the editor’s own machine.",
      "Làm phụ đề thường cần xử lý bản ghi dài và chỉnh thời gian nhiều lần. Tải lên một bản xuất mới sau mỗi lần chỉnh sẽ khiến công việc phụ thuộc vào mạng dù có thể xử lý ngay trên máy.",
    ],
    design: [
      "PDH Cut combines a Slint interface with Rust, FFmpeg and ONNX Runtime. A multitrack timeline holds edits, local models support captions and voice isolation, and FFmpeg handles media processing. JSON-RPC and MCP expose editing operations to automation tools.",
      "PDH Cut kết hợp giao diện Slint với Rust, FFmpeg và ONNX Runtime. Dòng thời gian nhiều lớp lưu các chỉnh sửa, mô hình cục bộ hỗ trợ phụ đề và tách giọng, còn FFmpeg xử lý phương tiện. JSON-RPC và MCP cho phép tự động hóa thao tác dựng.",
    ],
    example: [
      "Consider a cut just before a spoken phrase. The caption must move with the audio. Reviewing the cut in the timeline before exporting to 4K makes it easier to catch that timing error while the project remains editable.",
      "Giả sử cắt một đoạn ngay trước câu thoại. Phụ đề phải dịch theo âm thanh. Xem lại đúng điểm cắt trên dòng thời gian trước khi xuất 4K giúp phát hiện lỗi lệch giờ khi dự án vẫn còn chỉnh sửa được.",
    ],
  },
];

export const viet: Record<string, [string, string, string?]> = {
  pdhkey: ["Bộ gõ đa ngôn ngữ", "Bộ gõ hỗ trợ Telex, Simple Telex, VNI và VIQR, tự khôi phục từ tiếng Anh và tên biến trong mã nguồn. Từ điển ngoại tuyến hỗ trợ tiếng Nhật và tiếng Trung.", "Gõ tiếng Việt, Anh, Nhật, Trung và Hàn trên cùng một bàn phím."],
  "personal-tutor": ["Quản lý dạy thêm · Web và Android", "Gộp lịch học, lịch cá nhân và lịch dạy. Điểm danh để tính học phí, soạn tin nhắn và tạo mã VietQR. Dùng ngoại tuyến và có thể đồng bộ qua Supabase.", "Xếp lịch dạy, điểm danh và tính học phí hàng tháng ngay cả khi mất mạng."],
  "gia-lo": ["Ứng dụng Zalo cho máy tính", "Ứng dụng Zalo viết bằng Rust, lưu lịch sử SQLite riêng cho mỗi tài khoản. Hỗ trợ xem trước PDF, SVG, in ảnh và tự động hóa bằng REST API hoặc MCP.", "Tìm tin nhắn Zalo ngoại tuyến và hẹn giờ gửi từ desktop hoặc terminal."],
  "pdh-cut": ["Dựng video đa nền tảng", "Dựng video nhiều lớp trên Windows, macOS và Linux. Hỗ trợ phụ đề, tách giọng trên thiết bị, xuất 4K và tự động hóa qua MCP."],
  matchmate: ["Đặt sân thể thao", "Đặt sân cầu lông và pickleball, tham gia bằng mã sáu ký tự, cập nhật điểm và chia tiền sau trận. Đối soát tiền cọc VietQR qua SePay."],
  "ai-tutor": ["Nền tảng học tập với AI", "Luyện thi giới hạn thời gian, học qua thẻ và ôn lại câu sai. Giáo viên chia sẻ bài tập bằng mã và chuyển tài liệu thành câu hỏi với AI."],
  "vocab-studio": ["Học từ vựng Anh – Việt", "Tạo bộ từ cá nhân, ôn bằng thẻ 3D theo lịch SM-2, làm bài kiểm tra và đồng bộ tiến độ với Firestore nếu muốn."],
  "happy-land": ["Bản đồ dự án 3D", "Website song ngữ về dự án vườn cây tại Ia Pa, Gia Lai với bản đồ MapLibre 3D, công cụ tính toán và đăng ký tham quan."],
  pdhconvert: ["Chuyển đổi tệp trên Windows", "Chuyển đổi tệp Office, PDF, hình ảnh và bảng tính trên máy. Có giao diện đồ họa, dòng lệnh và nhận dạng chữ tiếng Việt."],
  "pdh-studio": ["Công cụ đa phương tiện", "Ứng dụng Electron cho Windows và macOS để chèn chữ vào video, tự động kết xuất và chuyển đổi tài liệu."],
  "studocu-downloader": ["Tiện ích Chrome", "Chuẩn bị trang tài liệu để in ra PDF bằng trình duyệt, giữ phần chữ có thể chọn và khôi phục bố cục sau khi in."],
  "module-shadowrocket-ios": ["Mô-đun cho iOS", "Tập hợp cấu hình và mã JavaScript cho Shadowrocket trên iOS, hỗ trợ phụ đề song ngữ và phát video trong cửa sổ nhỏ."],
  "pdh-portfolio": ["Portfolio tương tác 3D", "Portfolio dùng Next.js và React với bàn phím cơ 3D, chuyển động GSAP, bài viết kỹ thuật và biểu mẫu liên hệ qua Resend."],
};
