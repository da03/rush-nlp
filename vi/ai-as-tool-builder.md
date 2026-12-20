---
layout: tool-builder
essay_locale: vi
lang: vi
text_direction: ltr
permalink: /vi/ai-as-tool-builder/
title: Từ AI giải bài toán đến AI tạo công cụ — Dùng mô hình lớn để tạo mô hình nhỏ chuyên biệt
description: Yuntian Deng hình dung một tương lai khi ai cũng có thể dùng ngôn ngữ tự nhiên để tạo phần mềm. Với Program-as-Weights, mô hình lớn tạo ra các chương trình nơ-ron nhỏ để bạn dùng đi dùng lại trên thiết bị của mình.
read_more: Đọc toàn bộ bài viết
date_label: 5 tháng 6 năm 2026
original_en: Bản gốc tiếng Anh
original_x: Bài gốc trên X
date: 2026-12-20
last_modified_at: 2026-12-20
author: Yuntian Deng
og_type: article
helper: false
---

Hãy hình dung một ngày kia chúng ta có “SoftwareGPT”.

Bạn mua một con robot dọn nhà mới. Bạn chụp vài tấm ảnh các phòng trong nhà rồi đặt ra vài quy tắc, chẳng hạn như tránh đám dây điện ở góc kia.

Sau đó, SoftwareGPT tạo ra một chương trình nơ-ron chỉ nặng 20 MB.

Bạn nạp chương trình vào robot.

Vậy là xong. Giờ đây, robot dọn nhà bạn sạch bong mà không bao giờ phải gọi lại mô hình lớn trên đám mây.

Đó là tương lai mà chúng ta đang bước vào.

## Từ AI giải bài toán đến AI tạo công cụ

Hiện nay, chúng ta chủ yếu dùng AI để giải bài toán.

Bạn đặt câu hỏi, AI trả lời.

Nhưng rất nhiều việc không thể giải quyết xong chỉ sau một lần hỏi.

Đó là những công việc thường ngày mà ta **lặp đi lặp lại**.

Robot đâu chỉ dọn nhà bạn một lần. Nó dọn mỗi ngày.

Đó chính là lý do phần mềm truyền thống ra đời.

Khi một công việc cứ lặp lại, ta không muốn mỗi lần lại phải giải bài toán từ đầu. Ta muốn có một công cụ dùng được nhiều lần.

Tôi tin rằng AI cũng nên làm như vậy, nhưng dùng **mô hình** thay cho mã nguồn.

## Dùng AI để biên dịch tác vụ thành chương trình nơ-ron có thể tái sử dụng

Thay vì liên tục nhờ một mô hình khổng lồ làm đi làm lại cùng một việc, ta nhờ nó đúng **một lần** biên dịch tác vụ đó thành một mô hình nơ-ron nhỏ, chuyên biệt, có thể đảm đương công việc ấy mãi về sau.

Mô hình được tạo ra chính là chương trình nơ-ron, một dạng phần mềm mới.

Khi nói đến phần mềm ở đây, tôi không nói đến mã nguồn. Tôi đang nói đến mô hình.

## Chẳng phải chúng ta đã dùng AI để làm phần mềm rồi sao?

Chúng ta đã dùng AI để sinh mã. Nhưng đầu ra vẫn là mã theo kiểu truyền thống, chạy trên nền tảng phần mềm cũ.

Trong tương lai mà tôi đang mô tả, đầu ra không phải là mã.

Đó là một mô hình, một chương trình nơ-ron.

## Tương lai ấy sẽ như thế nào?

Mọi thiết bị đều được thiết kế để chạy AI ngay từ đầu.

Máy tính xách tay, điện thoại, ô tô, tủ lạnh và robot dọn nhà của bạn đều có thể chạy chương trình nơ-ron như cách phần cứng ngày nay chạy tệp nhị phân.

Thực ra, chương trình nơ-ron có thể còn chạy được trên nhiều loại thiết bị hơn cả phần mềm truyền thống. Các phép toán cơ bản chủ yếu là phép nhân ma trận và các phép biến đổi phi tuyến. Sẽ không còn cảnh “ứng dụng này không chạy được nữa vì máy Mac đời mới đã ngừng hỗ trợ chương trình 32 bit”.

Bạn không cần phải hỏi mô hình lớn trên đám mây mỗi lần làm việc đó.

Bạn không cần cho một công ty quyền truy cập dữ liệu riêng tư của mình mãi mãi.

Bạn cũng chẳng cần tủ lạnh nhà mình đoạt huy chương vàng môn toán hay đọc thuộc lòng tác phẩm của Shakespeare.

Bạn biên dịch chương trình nơ-ron một lần rồi chạy nó nhiều lần.

Trong ví dụ về robot dọn nhà, mô hình SoftwareGPT khổng lồ có thể chạy trên đám mây. Nó có thể hiểu nhiều kiểu nhà và đủ loại yêu cầu khi dọn dẹp. Nhưng mô hình nó tạo ra cho robot của bạn chỉ cần hiểu nhà bạn.

Nếu sau này bạn thay đồ đạc trong phòng khách, bạn chỉ cần nói với SoftwareGPT thế này.

“Đây là những chỗ đã thay đổi. Hãy nâng cấp phần mềm cho robot của tôi nhé.”

Phần mềm nơ-ron cũng được vá như phần mềm thông thường.

## Sao không chạy luôn một mô hình nhỏ đã qua tiền huấn luyện trên thiết bị của mình?

Một mô hình đa dụng nhỏ phải nén cả thế giới vào bên trong nó. Nó không thể am hiểu tường tận ngôi nhà **của bạn**.

Một chương trình nơ-ron chuyên biệt có thể dành **toàn bộ** năng lực của mình cho đúng những gì quan trọng với bạn.

Chỉ dùng lời nhắc thì không đủ để chuyên biệt hóa mô hình, vì cách này chỉ khơi gợi được những gì vốn đã tiềm ẩn trong mô hình.

Tinh chỉnh mô hình thì cần dữ liệu mà phần lớn người dùng không muốn tự mình thu thập.

## Sao không sinh mã thay vì tạo mô hình?

Về thực tế, không phải việc gì cũng giải quyết được bằng mã. Nhận ra sợi dây điện trong góc phòng hay xác định một tin nhắn có khẩn cấp hay không đều là những việc vốn không có ranh giới rõ ràng. Diễn đạt chúng bằng mã rất khó, thậm chí có lúc là bất khả thi.

Về kỹ thuật, rất khó huấn luyện toàn bộ quá trình sinh các token mã rời rạc từ đầu đến cuối. Còn quá trình sinh trọng số có giá trị liên tục thì khả vi. Nhờ vậy, ta thực sự có thể huấn luyện một trình biên dịch để tạo công cụ, cũng như cách ta huấn luyện mô hình để giải bài toán.

Xét về bản chất, ngôn ngữ lập trình được phát minh cho con người. Khi cả bên tạo ra chương trình lẫn bên thực thi đều là máy, tại sao lại bắt mọi thứ đi qua một ngôn ngữ dành cho con người? Cứ xuất thẳng các trọng số là được.

## Chúng ta cần gì để làm được điều đó?

Cách huấn luyện hiện nay chủ yếu tạo ra những mô hình biết giải bài toán.

ChatGPT được huấn luyện để đưa ra câu trả lời đúng khi nhận được một câu hỏi.

Nhưng nếu muốn AI trở thành người tạo công cụ, ta cần một cách huấn luyện mới.

Ta nên tiền huấn luyện mô hình để nó tạo ra những mô hình khác có khả năng trả lời câu hỏi.

Mục tiêu huấn luyện hiện nay là “Với đầu vào này, đầu ra đúng là gì?”

Mục tiêu mới là “Với tác vụ này, tôi cần tạo ra mô hình nào để nó có thể đưa ra kết quả đúng cho bất kỳ đầu vào nào?”

## Đó là điều chúng tôi đang xây dựng với ProgramAsWeights

Chúng tôi đã huấn luyện một trình biên dịch chuyển mô tả bằng ngôn ngữ tự nhiên thành chương trình nơ-ron.

Ví dụ, bạn yêu cầu “Viết cho tôi một hàm phân loại xem tin nhắn có khẩn cấp hay không”.

Trình biên dịch sẽ tạo ra một chương trình nơ-ron chạy ngay trên máy của bạn. Kết quả của nó vượt xa cách dùng lời nhắc với một mô hình cùng kích thước.

Chúng tôi đã đưa vào sử dụng những ứng dụng thực tế sau đây. Tất cả đều chạy trên CPU của thiết bị người dùng.

1. Trợ lý trên trang cá nhân của tôi ([yuntiandeng.com/#ask](https://yuntiandeng.com/#ask))

2. Một nhân vật 3D nhận lệnh điều khiển của bạn bằng ngôn ngữ tự nhiên ([programasweights.com/avatar](https://programasweights.com/avatar))

3. Trò chơi đoán từ, trong đó một người ngoài hành tinh phải đoán từ bí mật của bạn dựa trên những gợi ý bạn đưa ra ([programasweights.com/alien](https://programasweights.com/alien))

## Từ người dùng phần mềm đến người tạo ra phần mềm

Web đã biến chúng ta từ người tiêu thụ nội dung thành người tạo ra nội dung.

AI sắp làm điều tương tự với phần mềm.

Trong tương lai, người bình thường sẽ không chỉ mua phần mềm do các công ty làm ra.

Chúng ta sẽ dùng ngôn ngữ tự nhiên để biên dịch phần mềm của riêng mình, phục vụ những công việc lặp đi lặp lại trong cuộc sống.

Web đã biến tất cả mọi người thành người tạo ra nội dung.

AI sẽ biến tất cả mọi người thành người tạo ra phần mềm.

---

## Nghiên cứu về Program-as-Weights

[Program-as-Weights: A Programming Paradigm for Fuzzy Functions](https://arxiv.org/abs/2607.02512) của Wentao Zhang, Liliana Hotsko, Woojeong Kim, Pengyu Nie, Stuart Shieber và Yuntian Deng. NeurIPS 2026. Công bố lần đầu ngày 2 tháng 7 năm 2026.

PAW giới thiệu phương pháp lập trình bằng hàm mờ và giao diện giữa trình biên dịch với trình thông dịch để xây dựng các chương trình nơ-ron có thể dùng đi dùng lại trên thiết bị của bạn. Bạn có thể đọc về [cách PAW tạo và chạy các công cụ nơ-ron](https://programasweights.com/research/ai-as-tool-builder/), xem [tổng quan nghiên cứu](https://programasweights.com/research/) hoặc [tải trích dẫn BibTeX của bài báo](https://programasweights.com/reading-list/papers/2607.02512/citation.bib).
