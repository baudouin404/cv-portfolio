import re

file_path = r'c:\Users\PANDARE F. Baudouin\Desktop\fb.dev\CV\portfolio.html'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

def replace_thumb(match):
    full_item = match.group(0)
    src_match = re.search(r'data-src="([^"]+)"', full_item)
    title_match = re.search(r'data-title="([^"]+)"', full_item)
    type_match = re.search(r'data-type="([^"]+)"', full_item)
    
    if type_match and type_match.group(1) == 'image' and src_match:
        src = src_match.group(1)
        title = title_match.group(1) if title_match else 'Portfolio Item'
        
        new_item = re.sub(
            r'(<div class="item-thumb">\s*)<div\s+class="thumb-placeholder".*?</div>(\s*<span class="item-type-badge")',
            r'\1<img src="' + src + r'" alt="' + title + r'" />\2',
            full_item,
            flags=re.DOTALL
        )
        return new_item
    elif type_match and type_match.group(1) == 'web':
        title = title_match.group(1) if title_match else 'Web Site'
        short_title = 'DGFOMR' if 'DGFOMR' in title else 'NWAR'
        
        new_placeholder = f'''<div class="thumb-placeholder" style="background: #080808; display: flex; align-items: center; justify-content: center;">
              <div style="font-family: 'Outfit', sans-serif; font-size: 32px; font-weight: 700; color: #fff; letter-spacing: 2px;">{short_title}</div>
            </div>'''
            
        new_item = re.sub(
            r'<div\s+class="thumb-placeholder".*?</div>',
            new_placeholder,
            full_item,
            flags=re.DOTALL
        )
        return new_item
    return full_item

new_content = re.sub(r'<div\s+class="portfolio-item"[^>]*>.*?</div>\s*</div>', replace_thumb, content, flags=re.DOTALL)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)
print('Done!')
