-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: restaurante_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Entrantes y Tapas'),(2,'Platos de Cuchara y Principales'),(3,'Postres de Antaño'),(4,'Bodega y Bebidas');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` int DEFAULT NULL,
  `product_id` int DEFAULT NULL,
  `cantidad` int NOT NULL DEFAULT '1',
  `observaciones` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `order_id` (`order_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,12,1,''),(2,1,7,1,''),(3,1,16,1,''),(4,2,12,1,''),(5,2,2,1,''),(6,2,15,1,''),(7,3,11,1,''),(8,3,13,1,''),(9,3,1,1,''),(10,4,1,1,''),(11,4,12,1,''),(12,4,20,1,'');
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `table_id` int DEFAULT NULL,
  `estado` enum('pendiente','en_preparacion','listo','servido','pagado') DEFAULT 'pendiente',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `table_id` (`table_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`table_id`) REFERENCES `tables` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,1,'servido','2026-11-16 12:05:08'),(2,1,'servido','2026-11-16 13:21:43'),(3,1,'servido','2026-11-17 08:03:27'),(4,1,'listo','2026-11-17 08:17:16');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text,
  `precio` decimal(10,2) NOT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `disponible` tinyint(1) DEFAULT '1',
  `category_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,'Croquetas Caseras de la Abuela','Ración de 6 unidades de jamón ibérico elaboradas de forma artesanal.',8.50,NULL,1,1),(2,'Patatas Bravas de la Tía Luisa','Patatas cortadas a mano con salsa picante secreta y alioli suave.',6.00,NULL,1,1),(3,'Sopa de Cocido Madrileño','El tradicional caldo con fideos, servido bien caliente.',7.00,NULL,1,2),(4,'Carrillada de Ternera al Vino Tinto','Estofada a fuego lento durante horas con puré de patata trufado.',14.50,NULL,1,2),(5,'Arroz Caldoso con Bogavante','Receta marinera de la abuela (mínimo 2 personas, precio por ración).',18.00,NULL,1,2),(6,'Tarta de Queso Horneada','Cremosa por dentro, tostada por fuera y con toque de mermelada casera.',5.50,NULL,1,3),(7,'Arroz con Leche Cremoso','Infusionado con limón, canela en rama y un toque de azúcar tostado.',4.80,NULL,1,3),(8,'Vino de la Casa (Tinto/Blanco - Botella)','D.O. Ribera del Duero seleccionado especialmente.',12.00,NULL,1,4),(9,'Agua Mineral 50cl','Botella de agua fresca.',2.00,NULL,1,4),(10,'Salmorejo Cordobés','Crema fría de tomate con virutas de jamón serrano y huevo duro.',5.50,NULL,1,1),(11,'Gambas al Ajillo','Gambas frescas salteadas en aceite de oliva virgen extra, ajos y cayena.',9.00,NULL,1,1),(12,'Calamares a la Romana','Anillas de calamar tierno rebozadas y crujientes con limón.',8.00,NULL,1,1),(13,'Montadito de Lomo en Adobo','Lomo adobado casero servido en pan crujiente de pueblo.',4.50,NULL,1,1),(14,'Cochinillo Asado al Horno','Trocito crujiente por fuera y tierno por dentro, estilo tradicional.',16.50,NULL,1,2),(15,'Albóndigas de la Abuela','Albóndigas de ternera y cerdo en salsa de verduras de la huerta.',11.00,NULL,1,2),(16,'Merluza a la Vasca','Lomo de merluza fresco con almejas, espárragos y salsa verde.',13.50,NULL,1,2),(17,'Caña de Cerveza Bien Fría','Cerveza de barril de grifo con su espumita.',2.20,NULL,1,4),(18,'Tinto de Verano Casero','Vino tinto de la casa con refresco de limón natural y rodaja de naranja.',3.00,NULL,1,4),(19,'Zumo de Naranja Natural','Exprimido al momento con naranjas valencianas.',3.20,NULL,1,4),(20,'Café de Puchero o Carajillo','Café tradicional infusionado con un toque de brandy o solo.',2.00,NULL,1,4),(21,'Coca-Cola Zero / Original','Lata de 33cl bien fría.',2.20,NULL,1,4),(22,'Fanta Naranja','Lata de 33cl con hielo y rodaja de naranja.',2.20,NULL,1,4),(23,'Fanta Limón','Lata de 33cl bien fresquita.',2.20,NULL,1,4),(24,'Zumo de Melocotón','Botellín de zumo natural de melocotón.',2.00,NULL,1,4),(25,'Zumo de Piña','Botellín de zumo de piña tropical.',2.00,NULL,1,4),(26,'Tarta de Queso al Horno','Tarta casera super cremosa con mermelada de arándanos.',5.20,NULL,1,3),(27,'Flan de Huevo de la Abuela','Elaborado según la receta tradicional con caramelo líquido.',4.00,NULL,1,3),(28,'Torta de la Abuela con Chocolate','Capas de galleta maría, natillas caseras y cobertura de chocolate.',4.50,NULL,1,3),(29,'Coulant de Chocolate con Helado','Bizcocho tibio de chocolate relleno fundente con bola de helado de vainilla.',5.50,NULL,1,3),(30,'Copa de Helado Variado','Tres bolas a elegir: chocolate, fresa o vainilla con nata y sirope.',3.80,NULL,1,3);
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `purchase_orders`
--

DROP TABLE IF EXISTS `purchase_orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `purchase_orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `supplier_id` int DEFAULT NULL,
  `descripcion_pedido` text NOT NULL,
  `costo` decimal(10,2) NOT NULL,
  `estado` enum('pendiente','recibido','cancelado') DEFAULT 'pendiente',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `supplier_id` (`supplier_id`),
  CONSTRAINT `purchase_orders_ibfk_1` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `purchase_orders`
--

LOCK TABLES `purchase_orders` WRITE;
/*!40000 ALTER TABLE `purchase_orders` DISABLE KEYS */;
/*!40000 ALTER TABLE `purchase_orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `suppliers`
--

DROP TABLE IF EXISTS `suppliers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `suppliers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `contacto` varchar(100) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `tipo_producto` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `suppliers`
--

LOCK TABLES `suppliers` WRITE;
/*!40000 ALTER TABLE `suppliers` DISABLE KEYS */;
INSERT INTO `suppliers` VALUES (1,'Bebidas del Norte S.L.','Carlos Gómez','912345678','pedidos@bebidasnorte.es','Bodega y Bebidas'),(2,'Carnicería Hermanos Pérez','Luis Pérez','918765432','ventas@perezbovinos.com','Carnicería y Embutidos'),(3,'Frutas y Verduras La Huerta','María Sánchez','915554333','huerta@lahuerta.com','Verduras y Frescos'),(4,'Bebidas del Norte S.L.','Carlos Gómez','912345678','pedidos@bebidasnorte.es','Bodega y Bebidas'),(5,'Carnicería Hermanos Pérez','Luis Pérez','918765432','ventas@perezbovinos.com','Carnicería y Embutidos'),(6,'Frutas y Verduras La Huerta','María Sánchez','915554433','huerta@lahuerta.com','Verduras y Frescos');
/*!40000 ALTER TABLE `suppliers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tables`
--

DROP TABLE IF EXISTS `tables`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tables` (
  `id` int NOT NULL AUTO_INCREMENT,
  `numero_mesa` int NOT NULL,
  `qr_token` varchar(255) DEFAULT NULL,
  `estado` enum('libre','ocupada') DEFAULT 'libre',
  PRIMARY KEY (`id`),
  UNIQUE KEY `numero_mesa` (`numero_mesa`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tables`
--

LOCK TABLES `tables` WRITE;
/*!40000 ALTER TABLE `tables` DISABLE KEYS */;
INSERT INTO `tables` VALUES (1,1,'token_mesa_1','ocupada'),(2,2,'token_mesa_2','libre'),(3,3,'token_mesa_3','libre'),(4,4,'token_mesa_4','libre'),(5,5,'token_mesa_5','libre'),(6,6,'token_mesa_6','libre');
/*!40000 ALTER TABLE `tables` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('admin','camarero','cocinero','cliente') DEFAULT 'cliente',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Manuela (Dueña)','admin@lacasadelabuela.com','123456','admin','2026-11-16 12:04:45'),(2,'Pedro (Camarero)','camarero@lacasadelabuela.com','123456','camarero','2026-11-16 12:04:45'),(3,'Chef Antonio','cocina@lacasadelabuela.com','123456','cocinero','2026-11-16 12:04:45');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-17 12:51:29
