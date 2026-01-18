# Page snapshot

```yaml
- generic [ref=e3]:
  - button "Volver al Dashboard" [ref=e4] [cursor=pointer]
  - heading "Posiciones" [level=2] [ref=e5]
  - generic [ref=e6]:
    - textbox "Buscar por título" [ref=e8]
    - textbox [ref=e10]:
      - /placeholder: Buscar por fecha
    - combobox [ref=e12]:
      - option "Estado" [selected]
      - option "Abierto"
      - option "Contratado"
      - option "Cerrado"
      - option "Borrador"
    - combobox [ref=e14]:
      - option "Manager" [selected]
      - option "John Doe"
      - option "Jane Smith"
      - option "Alex Jones"
```