-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 07, 2026 at 12:25 PM
-- Server version: 10.4.27-MariaDB
-- PHP Version: 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `clinic_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

CREATE TABLE `appointments` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `doctor_id` int(11) DEFAULT NULL,
  `department_id` int(11) NOT NULL,
  `symptoms` text DEFAULT NULL,
  `ai_prediction` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ai_prediction`)),
  `status` enum('pending','confirmed','examining','completed','cancelled') DEFAULT 'pending',
  `appointment_date` date NOT NULL,
  `slot_time` varchar(50) NOT NULL,
  `type` enum('normal','vip') DEFAULT 'normal',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`id`, `patient_id`, `doctor_id`, `department_id`, `symptoms`, `ai_prediction`, `status`, `appointment_date`, `slot_time`, `type`, `created_at`) VALUES
(1, 4, 1, 1, 'tiểu đêm tiểu nhiều lần là bệnh gì\n', '{\"disease\":\"Hội chứng bàng quang tăng hoạt (OAB), Viêm đường tiết niệu, Phì đại tuyến tiền liệt (ở nam giới) hoặc dấu hiệu của bệnh Đái tháo đường.\",\"level\":\"Thấp (Tuy nhiên có thể cảnh báo mức độ Cao nếu đi kèm các triệu chứng như sốt, tiểu buốt, tiểu ra máu, hoặc sụt cân không rõ nguyên nhân).\",\"advice\":\"Bạn nên hạn chế uống nhiều nước vào buổi tối trước khi đi ngủ, kiêng các chất kích thích như rượu, bia, trà, cà phê. Không nên nhịn tiểu quá lâu và nên tập các bài tập cơ sàn chậu (Kegel). Hãy đến gặp bác sĩ sớm để thực hiện xét nghiệm nước tiểu, siêu âm hệ tiết niệu nhằm tìm ra nguyên nhân chính xác. *CẢNH BÁO: Thông tin này chỉ mang tính chất tham khảo, không thay thế cho việc chẩn đoán, khám bệnh và điều trị của bác sĩ chuyên khoa.*\",\"specialty\":\"Khoa Thận - Tiết niệu\"}', 'completed', '2026-06-07', 'AI-Consult', 'normal', '2026-06-07 04:32:57'),
(2, 4, 1, 1, 'ol', '{\"disease\":\"Nghi ngờ Rối loạn khứu giác (Olfactory Dysfunction) hoặc Thiểu niệu (Oliguria)\",\"level\":\"Thấp đến Cao (tùy thuộc vào triệu chứng thực tế)\",\"advice\":\"Ký tự \'ol\' có thể là viết tắt y khoa của \'Olfactory\' (liên quan đến khứu giác/mất mùi) hoặc \'Oliguria\' (thiểu niệu/tiểu ít). Nếu bạn bị giảm khả năng ngửi, hãy vệ sinh mũi bằng nước muối sinh lý. Nếu bạn gặp tình trạng tiểu ít, hãy uống đủ nước và theo dõi lượng nước tiểu. CẢNH BÁO: Đây chỉ là thông tin tham khảo dựa trên từ khóa ngắn, không thể thay thế cho chẩn đoán chuyên khoa của bác sĩ.\",\"specialty\":\"Khoa Tai Mũi Họng (nếu liên quan đến khứu giác) hoặc Khoa Thận - Tiết niệu (nếu liên quan đến đường tiểu)\"}', 'completed', '2026-06-07', '15:30', 'vip', '2026-06-07 04:37:28'),
(3, 4, NULL, 1, 'tôi bị đau nửa đầu', '{\"disease\":\"Hội chứng đau nửa đầu (Migraine)\",\"level\":\"Thấp\",\"advice\":\"Bạn nên nghỉ ngơi trong phòng tối và yên tĩnh, tránh ánh sáng mạnh và tiếng ồn. Uống đủ nước, có thể chườm lạnh lên vùng trán hoặc thái dương. Hạn chế sử dụng các chất kích thích như cà phê, rượu bia và tránh căng thẳng. Tuy nhiên, nếu bạn gặp phải các triệu chứng như: đau đầu dữ dội đột ngột (đau như búa bổ), kèm theo sốt, cứng cổ, co giật, lú lẫn, nhìn đôi, hoặc tê yếu/liệt nửa người, hãy đến ngay cơ sở y tế gần nhất vì đây có thể là dấu hiệu nguy hiểm.\",\"specialty\":\"Chuyên khoa Nội Thần kinh\"}', 'pending', '2026-06-07', 'AI-Consult', 'normal', '2026-06-07 04:44:36'),
(4, 4, 1, 1, 'đau đầu', '{\"disease\":\"Đau đầu do căng thẳng (Tension headache) hoặc Đau nửa đầu (Migraine)\",\"level\":\"Thấp\",\"advice\":\"Hãy nghỉ ngơi ở nơi yên tĩnh, hạn chế sử dụng thiết bị điện tử, uống đủ nước và có thể massage nhẹ vùng thái dương. Nếu tình trạng đau đầu kéo dài, tăng dần về cường độ, hoặc đi kèm các dấu hiệu nguy hiểm như: đau dữ dội đột ngột (đau như búa bổ), sốt, cứng cổ, co giật, nhìn mờ, yếu liệt chi hoặc khó nói, bạn cần đến ngay phòng cấp cứu gần nhất.\",\"specialty\":\"Chuyên khoa Nội thần kinh\"}', 'completed', '2026-06-07', '16:30', 'vip', '2026-06-07 04:46:11'),
(5, 6, 1, 1, 'đau đầu', '{\"disease\":\"Đau đầu do căng thẳng (Tension Headache) hoặc Đau nửa đầu (Migraine)\",\"level\":\"Thấp\",\"advice\":\"Nên nghỉ ngơi trong không gian yên tĩnh và thoáng mát, uống đủ nước, hạn chế sử dụng thiết bị điện tử và giảm thiểu căng thẳng. Tránh tự ý lạm dụng thuốc giảm đau khi chưa có chỉ định. Hãy đến cơ sở y tế ngay lập tức nếu đau đầu dữ dội đột ngột (đau đầu sét đánh), đau kèm theo sốt, cứng gáy, co giật, lú lẫn hoặc có các dấu hiệu thần kinh khu trú như yếu liệt chi, nhìn mờ.\",\"specialty\":\"Khoa Nội thần kinh\"}', 'confirmed', '2026-06-07', 'AI-Consult', 'normal', '2026-06-07 10:19:43'),
(6, 7, 1, 1, 'đau đầu', '{\"disease\":\"Đau đầu do căng thẳng (Tension Headache) hoặc Đau nửa đầu (Migraine)\",\"level\":\"Thấp\",\"advice\":\"CẢNH BÁO: Thông tin này chỉ mang tính chất tham khảo. Bạn nên nghỉ ngơi trong phòng tối và yên tĩnh, uống đủ nước, hạn chế sử dụng thiết bị điện tử và giảm thiểu căng thẳng. KHẨN CẤP: Nếu bạn gặp các triệu chứng như đau đầu dữ dội đột ngột (đau đầu sét đánh), đau kèm sốt, cứng cổ, tê yếu tay chân, khó nói hoặc mờ mắt, cần đến ngay cơ sở y tế gần nhất để cấp cứu.\",\"specialty\":\"Chuyên khoa Nội Thần kinh\"}', 'confirmed', '2026-06-07', 'AI-Consult', 'normal', '2026-06-07 10:20:46'),
(7, 7, 1, 1, 'đau đầu', '{\"disease\":\"Đau đầu do căng thẳng (Tension Headache) hoặc Đau nửa đầu (Migraine)\",\"level\":\"Thấp\",\"advice\":\"Nghỉ ngơi tại nơi yên tĩnh và thiếu ánh sáng, uống đủ nước, hạn chế sử dụng thiết bị điện tử và có thể chườm ấm/lạnh vùng trán. Tránh tự ý lạm dụng thuốc giảm đau. CẦN ĐI CẤP CỨU NGAY nếu đau đầu dữ dội đột ngột (đau như búa bổ), kèm sốt cao, cứng cổ, co giật, yếu liệt tay chân, nhìn mờ hoặc nói ngọng.\",\"specialty\":\"Chuyên khoa Nội Thần kinh\"}', 'completed', '2026-06-08', '15:30', 'vip', '2026-06-07 10:21:29');

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`id`, `name`, `description`) VALUES
(1, 'Nội tổng quát', 'Khám các bệnh nội khoa phổ biến'),
(2, 'Nhi khoa', 'Chăm sóc sức khỏe trẻ em'),
(3, 'Ngoại khoa', 'Phẫu thuật và các bệnh ngoại khoa'),
(4, 'Sản nhi', 'Chăm sóc mẹ và bé'),
(5, 'Tai Mũi Họng', 'Các bệnh về tai mũi họng');

-- --------------------------------------------------------

--
-- Table structure for table `doctors`
--

CREATE TABLE `doctors` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `department_id` int(11) NOT NULL,
  `bio` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `experience` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `doctors`
--

INSERT INTO `doctors` (`id`, `user_id`, `department_id`, `bio`, `image`, `experience`) VALUES
(1, 2, 1, 'Chuyên gia nội khoa với hơn 10 năm kinh nghiệm.', NULL, 10);

-- --------------------------------------------------------

--
-- Table structure for table `medicines`
--

CREATE TABLE `medicines` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `unit` varchar(50) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `stock_quantity` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `medicines`
--

INSERT INTO `medicines` (`id`, `name`, `unit`, `price`, `stock_quantity`) VALUES
(1, 'Paracetamol 500mg', 'Viên', '2000.00', 985),
(2, 'Amoxicillin', 'Viên', '5000.00', 500);

-- --------------------------------------------------------

--
-- Table structure for table `prescriptions`
--

CREATE TABLE `prescriptions` (
  `id` int(11) NOT NULL,
  `appointment_id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `diagnosis` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prescriptions`
--

INSERT INTO `prescriptions` (`id`, `appointment_id`, `doctor_id`, `patient_id`, `diagnosis`, `created_at`) VALUES
(1, 2, 1, 4, 'Nghi ngờ Rối loạn khứu giác (Olfactory Dysfunction) hoặc Thiểu niệu (Oliguria)', '2026-06-07 04:41:32'),
(2, 4, 1, 4, 'Đau đầu do căng thẳng (Tension headache) hoặc Đau nửa đầu (Migraine)', '2026-06-07 04:50:45'),
(3, 1, 1, 4, 'Hội chứng bàng quang tăng hoạt (OAB), Viêm đường tiết niệu, Phì đại tuyến tiền liệt (ở nam giới) hoặc dấu hiệu của bệnh Đái tháo đường.', '2026-06-07 10:22:46'),
(4, 7, 1, 7, 'abc', '2026-06-07 10:23:31');

-- --------------------------------------------------------

--
-- Table structure for table `prescription_details`
--

CREATE TABLE `prescription_details` (
  `id` int(11) NOT NULL,
  `prescription_id` int(11) NOT NULL,
  `medicine_id` int(11) NOT NULL,
  `dosage` varchar(255) DEFAULT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prescription_details`
--

INSERT INTO `prescription_details` (`id`, `prescription_id`, `medicine_id`, `dosage`, `quantity`) VALUES
(1, 1, 1, '', 1),
(2, 2, 1, '', 1),
(3, 3, 1, '', 12),
(4, 4, 1, '', 1);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `role` enum('patient','doctor','admin') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `full_name`, `phone`, `role`, `created_at`) VALUES
(1, 'admin@demo.com', '$2b$10$mRARAFHHCyGBshyXBJd.KuuJxepXGmXtwKGrgOBEBB7lw7Y7tDHi6', 'Hệ thống Quản trị', '0123456789', 'admin', '2026-06-07 04:32:16'),
(2, 'doctor@demo.com', '$2b$10$mRARAFHHCyGBshyXBJd.KuuJxepXGmXtwKGrgOBEBB7lw7Y7tDHi6', 'Bác sĩ Nguyễn Thành Trung', '0987654321', 'doctor', '2026-06-07 04:32:16'),
(3, 'patient@demo.com', '$2b$10$mRARAFHHCyGBshyXBJd.KuuJxepXGmXtwKGrgOBEBB7lw7Y7tDHi6', 'Bệnh nhân Trần Văn An', '0333444555', 'patient', '2026-06-07 04:32:16'),
(4, 'demo123456@gmail.com', '$2b$10$/VXItnF8r3O3QFfYSZSbzOuG7tG4LhumXRg7CHAP4veikf6KTkdzG', 'demowebsite', '0364877526', 'patient', '2026-06-07 04:32:22'),
(5, 'demo45678@gmail.com', '$2b$10$3ps59Ikm3FH9e3DHZ5COyuV1pIBD5kEj8GXMPljNEigWo3LYMjoOq', 'demo45678', '036487752', 'patient', '2026-06-07 10:11:02'),
(6, 'demo789@gmail.com', '$2b$10$oElAoFxfbnmTs4lr1fL7E.v/lmVG0I3JBN5p4UG1hNyHRVyyYhBRi', 'demo789', '0364877526', 'patient', '2026-06-07 10:15:45'),
(7, 'demo678@gmail.com', '$2b$10$259mUQ66gCtrFkLqmEOLheUPXbnkYhgJLHbqVAgjSyobuz3.S/1i.', 'demo678', '0364877525', 'patient', '2026-06-07 10:20:23');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `appointments`
--
ALTER TABLE `appointments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `patient_id` (`patient_id`),
  ADD KEY `doctor_id` (`doctor_id`),
  ADD KEY `department_id` (`department_id`);

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `doctors`
--
ALTER TABLE `doctors`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `department_id` (`department_id`);

--
-- Indexes for table `medicines`
--
ALTER TABLE `medicines`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prescriptions`
--
ALTER TABLE `prescriptions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `appointment_id` (`appointment_id`),
  ADD KEY `doctor_id` (`doctor_id`),
  ADD KEY `patient_id` (`patient_id`);

--
-- Indexes for table `prescription_details`
--
ALTER TABLE `prescription_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `prescription_id` (`prescription_id`),
  ADD KEY `medicine_id` (`medicine_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `appointments`
--
ALTER TABLE `appointments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `doctors`
--
ALTER TABLE `doctors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `medicines`
--
ALTER TABLE `medicines`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `prescriptions`
--
ALTER TABLE `prescriptions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `prescription_details`
--
ALTER TABLE `prescription_details`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointments`
--
ALTER TABLE `appointments`
  ADD CONSTRAINT `appointments_ibfk_1` FOREIGN KEY (`patient_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `appointments_ibfk_2` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`),
  ADD CONSTRAINT `appointments_ibfk_3` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`);

--
-- Constraints for table `doctors`
--
ALTER TABLE `doctors`
  ADD CONSTRAINT `doctors_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `doctors_ibfk_2` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`);

--
-- Constraints for table `prescriptions`
--
ALTER TABLE `prescriptions`
  ADD CONSTRAINT `prescriptions_ibfk_1` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`),
  ADD CONSTRAINT `prescriptions_ibfk_2` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`),
  ADD CONSTRAINT `prescriptions_ibfk_3` FOREIGN KEY (`patient_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `prescription_details`
--
ALTER TABLE `prescription_details`
  ADD CONSTRAINT `prescription_details_ibfk_1` FOREIGN KEY (`prescription_id`) REFERENCES `prescriptions` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `prescription_details_ibfk_2` FOREIGN KEY (`medicine_id`) REFERENCES `medicines` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
