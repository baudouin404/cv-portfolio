import re

file_path = r'c:\Users\PANDARE F. Baudouin\Desktop\fb.dev\CV\portfolio.html'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

def replace_item(match):
    full_item = match.group(0)
    
    # Check if this item is an image type
    if 'data-type="image"' in full_item:
        src_m = re.search(r'data-src="([^"]+)"', full_item)
        title_m = re.search(r'data-title="([^"]+)"', full_item)
        
        if src_m:
            src = src_m.group(1)
            title = title_m.group(1) if title_m else 'Image'
            
            # The structure is:
            # <div class="item-thumb">
            #   <div class="thumb-placeholder" ...>
            #     <div class="thumb-icon">...</div>
            #     <div class="thumb-label">...</div>
            #   </div>
            #   <span class="item-type-badge">...</span>
            
            # We replace from <div class="thumb-placeholder" to </div> just before <span class="item-type-badge">
            new_item = re.sub(
                r'<div\s+class="thumb-placeholder".*?</div>\s*</div>\s*(<span class="item-type-badge")',
                r'<img src="' + src + r'" alt="' + title + r'" />\n            \1',
                full_item,
                flags=re.DOTALL
            )
            return new_item
    return full_item

new_content = re.sub(r'<div\s+class="portfolio-item"[^>]*>.*?</div>\s*</div>\s*(?=<!--|<div)', replace_item, content, flags=re.DOTALL)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)
print('Fixed!')
