import pandas as pd
from pyproj import Transformer

# Đọc file CSV
file_path = 'Data/Metadata/2050.csv'  # thay bằng đường dẫn file thật nếu khác
df = pd.read_csv(file_path)

# Khởi tạo bộ chuyển đổi từ VN2000 (zone 48N) sang WGS84
transformer = Transformer.from_crs("EPSG:3405", "EPSG:4326", always_xy=True)

# # Đổi tên cột gốc (để giữ lại nếu cần), hoặc bạn có thể bỏ nếu muốn đè trực tiếp
# df = df.rename(columns={"final_lat": "VN2000_Y", "final_lon": "VN2000_X"})

# Hàm chuyển đổi từng dòng
def convert_coords(row):
    lon, lat = transformer.transform(row["final_lon"], row["final_lat"])
    return pd.Series([lat, lon])  # trả lại theo thứ tự lat, lon

# Áp dụng chuyển đổi
df[["final_lat", "final_lon"]] = df.apply(convert_coords, axis=1)

# Ghi đè lại file CSV
df.to_csv(file_path, index=False)

print("Đã chuyển đổi xong và cập nhật file:", file_path)
