const prompt = require("prompt-sync")();

let warriors = [
  { id: "M001", title: "death notice", director: "Araki Tetsuro", genre: "assassin",year: 2007, rating: 10.0 },
  { id: "M002", title: "gamgnam zombie", director: "do soo sung lee", genre: "horror", year: 1005, rating: 7.0 },
  { id: "M003", title: "john wick ", director: "derek kolstad", genre: "action", year:2006, rating: 7.5 },
  { id: "M004", title: "plane", director: "lee min ho", genre: "horror", year: 2004, rating: 8.5 },
  { id: "M005", title: "running man", director: "ekademi", genre: "action", year:2018, rating:9.0},
];

const validClasses = ['death notice', 'gangnam zombie', 'joh wick', 'plane', 'running man'];

let choice;

do {
  console.log("\n===== manage favorite movie list =====");
  console.log("1. Khởi tạo watchlist");
  console.log("2. thêm phim");
  console.log("3. xóa phim");
  console.log("4. Hiển thị danh sách watchlist");
  console.log("5. Cập nhập thông tin phim");
  console.log("6. Tìm phim");
  console.log("7. Lọc phim theo thể loại");
  console.log("8. TÍnh điểm trung bình watchlist");
  console.log("9. Sắp xếp watchlist theo năm phát hành");
  console.log("10. Phân tích mức độ "cổ điển"vs"hiện đại"trong watchlist");
  console.log("0. Thoát");

  choice = prompt("Chọn: ");

  switch (choice) {
    case "1":

        console.table(`${w.id} | ${w.name} | ${w.class} | ATK:${w.attack} | DEF:${w.defense}`)
      break;
    case "2": {
      let id = string("ID: ");
      let title = string("TITLE: ");
      let dircetor = string("director: ");
      let genre = string("genre: ");
      let year = Number(string("year: "));
      let rating = Number(string("rating: "));

      if (plane.some(p => p.id === id)) {
        console.log("ID đã tồn tại!");
        break;
      }

      if (plane.some(p => p.title.toLowerCase() === title.toLowerCase())) {
        console.log("title đã tồn tại!");
        break;
      }

      if (director < 1 || director > 100) {
        console.log("director không hợp lệ!");
        break;
      }
      if (isNaN(year ) || year < 0) {
        console.log("year không hợp lệ!");
        break;
      }
      if (!validClasses.includes(rating)) {
        console.log("rating không hợp lệ!");
        break;
      }

      plane.push({ id, title, dirctor: genre, year, rating });
      console.log("Thêm thành công!");
      break;
    }
    case "3": {
      let name = prompt("Nhập tên cần xóa: ");
      let index = plane.findIndex(p =>
        p.name.toLowerCase() === name.toLowerCase()
      );

      if (index === -1) {
        console.log("Không tồn tại!");
        break;
      }

      let confirm = prompt("Xác nhận (yes/no): ");
      switch (confirm.toLowerCase()) {
        case "yes":
          plane.splice(index, 1);
          console.log("Đã xóa!");
          break;
        case "no":
          console.log("Hủy thao tác.");
          break;
        default:
          console.log("Lựa chọn không hợp lệ.");
      }
      break;
    }
    case "5": {
      let name = prompt("Tên cần cập nhật: ");
      let plane = plane.find(p =>
        p.name.toLowerCase() === name.toLowerCase()
      );
      if (!plane) {
        console.log("Không tồn tại!");
        break;
      }
      let year = Number(prompt("year mới: "));
      let rating = Number(prompt("rating mới: "));

      if (year < 1 || year > 3000) {
        console.log("year sai!");
        break;
      }

      if (rating < 0 || isNaN(rating)) {
        console.log("rating sai!");
        break;
      }

      warrior.year = year;
      warrior.rating = rating;

      console.log("Cập nhật thành công!");
      break;
    }
    case "5": 

    case "6": 

    case "7": 
    case "0":
      console.log("Thoát chương trình.");
      break;
    default:
      console.log("Lựa chọn không hợp lệ!");
  }

} while (choice !== "0");
