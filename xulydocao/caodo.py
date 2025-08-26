import pandas as pd
import rasterio
from rasterio.transform import rowcol
from rasterio.merge import merge
import geopandas as gpd
import glob

# Đọc tọa độ các trạm từ file CSV
stations_df = pd.read_csv('Data/Metadata/2050.csv')

# Lấy danh sách tất cả file tif trong thư mục DEM
dem_files = glob.glob('Data/USGSDEM/*.tif') 

# Mở và ghép các file DEM
src_files_to_mosaic = [rasterio.open(fp) for fp in dem_files]
mosaic, out_transform = merge(src_files_to_mosaic)

# Hàm lấy độ cao tại 1 điểm
def get_elevation(lon, lat):
    try:
        row, col = rowcol(out_transform, lon, lat)
        return mosaic[0, row, col]
    except:
        return None  # ngoài rìa DEM

# Tính độ cao cho từng trạm
stations_df["do_cao"] = stations_df.apply(
    lambda row: get_elevation(row["final_lon"], row["final_lat"]), axis=1
)

# In thử
print(stations_df.head())

# Xuất ra file metadata CSV mới
stations_df.to_csv("xulydocao/Caodo2050.csv", index=False)
