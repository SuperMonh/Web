import os
import time
import re

html_path = "Untitled-1.html"
gallery_dir = "gallery"

def get_gallery_images():
    if not os.path.exists(gallery_dir):
        return []
    valid_extensions = ('.png', '.jpg', '.jpeg', '.webp', '.gif')
    # Filter files ending with valid image extensions
    files = [f"gallery/{f}" for f in os.listdir(gallery_dir) if f.lower().endswith(valid_extensions)]
    # Sort files alphabetically to maintain consistent order
    return sorted(files)

def update_html(images):
    if not os.path.exists(html_path):
        print(f"Error: {html_path} not found.")
        return
    
    try:
        with open(html_path, "r", encoding="utf-8") as f:
            content = f.read()
        
        # Format the replacement array
        array_lines = [f"      '{img}'" for img in images]
        formatted_array = "const galleryImages = [\n" + ",\n".join(array_lines) + "\n    ];"
        
        # Regular expression to match the galleryImages array declaration
        pattern = r"const galleryImages\s*=\s*\[[^\]]*\];"
        
        # Check if the declaration exists in the file
        if not re.search(pattern, content):
            print("Warning: Could not find 'const galleryImages = [...];' declaration in HTML file.")
            return
            
        new_content = re.sub(pattern, formatted_array, content)
        
        # Write only if content has changed to avoid unnecessary disk writes
        if new_content != content:
            with open(html_path, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"[{time.strftime('%H:%M:%S')}] Automatically updated {html_path} with {len(images)} images.")
    except Exception as e:
        print(f"Error updating HTML file: {e}")

def main():
    print("=" * 60)
    print(" SUPERMONH - Gallery Directory Watcher")
    print(f" Watching folder: '{os.path.abspath(gallery_dir)}'")
    print(f" Targeting file:  '{os.path.abspath(html_path)}'")
    print(" Simply add or remove image files in the gallery folder to auto-sync.")
    print(" Press Ctrl+C to stop.")
    print("=" * 60)
    
    last_state = None
    while True:
        try:
            current_images = get_gallery_images()
            current_state = ",".join(current_images)
            
            if current_state != last_state:
                update_html(current_images)
                last_state = current_state
                
            time.sleep(1.5) # Poll every 1.5 seconds for instant updates
        except KeyboardInterrupt:
            print("\nWatcher stopped.")
            break
        except Exception as e:
            print(f"Unexpected error: {e}")
            time.sleep(5)

if __name__ == "__main__":
    main()
