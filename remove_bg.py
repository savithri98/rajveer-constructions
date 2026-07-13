from rembg import remove
from PIL import Image

input_path = 'public/ceo1.jpeg'
output_path = 'public/ceo1-nobg.png'

input = Image.open(input_path)
output = remove(input)
output.save(output_path)
