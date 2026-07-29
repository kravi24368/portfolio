from PIL import Image
img = Image.open("android-icon-.png")

resized2 = img.resize((36, 36), Image.Resampling.LANCZOS)
resized2.save("android-icon-36x36.png")

resized3 = img.resize((48, 48), Image.Resampling.LANCZOS)
resized3.save("android-icon-48x48.png")

resized3 = img.resize((72, 72), Image.Resampling.LANCZOS)
resized3.save("android-icon-72x72.png")

resized3 = img.resize((96, 96), Image.Resampling.LANCZOS)
resized3.save("android-icon-96x96.png")

resized3 = img.resize((144, 144), Image.Resampling.LANCZOS)
resized3.save("android-icon-144x144.png")

resized3 = img.resize((192, 192), Image.Resampling.LANCZOS)
resized3.save("android-icon-192x192.png")