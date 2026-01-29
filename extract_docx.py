import zipfile
import xml.etree.ElementTree as ET
import sys

def extract_text_from_docx(docx_path):
    try:
        with zipfile.ZipFile(docx_path) as z:
            xml_content = z.read('word/document.xml')
            tree = ET.fromstring(xml_content)
            
            # Namespace for Word
            namespaces = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            
            text_parts = []
            # Iterate over all paragraph elements
            for p in tree.iterfind('.//w:p', namespaces):
                para_text = []
                for node in p.iter():
                    if node.tag.endswith('}t'): # Text node
                        if node.text:
                            para_text.append(node.text)
                    elif node.tag.endswith('}br'): # Break node
                        para_text.append('\n')
                    elif node.tag.endswith('}tab'): # Tab node
                        para_text.append('\t')
                
                text_parts.append(''.join(para_text))
            
            return '\n'.join(text_parts)
    except Exception as e:
        return f"Error reading docx: {e}"

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python extract_docx.py <docx_path>")
        sys.exit(1)
        
    docx_path = sys.argv[1]
    print(extract_text_from_docx(docx_path))
