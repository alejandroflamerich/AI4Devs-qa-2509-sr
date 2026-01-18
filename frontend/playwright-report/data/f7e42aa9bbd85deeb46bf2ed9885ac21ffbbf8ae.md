# Page snapshot

```yaml
- generic [ref=e3]:
  - heading "Agregar Candidato" [level=1] [ref=e4]
  - generic [ref=e6]:
    - generic [ref=e7]:
      - generic [ref=e8]:
        - generic [ref=e9]:
          - generic [ref=e10]: Nombre
          - textbox "Nombre" [ref=e11]: E2E_First_1768713024660
        - generic [ref=e12]:
          - generic [ref=e13]: Apellido
          - textbox "Apellido" [ref=e14]: Candidate
        - generic [ref=e15]:
          - generic [ref=e16]: Correo Electrónico
          - textbox "Correo Electrónico" [ref=e17]: e2e.1768713024660@example.com
        - generic [ref=e18]:
          - generic [ref=e19]: Teléfono
          - textbox "Teléfono" [ref=e20]
        - generic [ref=e21]:
          - generic [ref=e22]: Dirección
          - textbox "Dirección" [ref=e23]
      - generic [ref=e24]:
        - generic [ref=e25]:
          - generic [ref=e26]: CV
          - generic [ref=e27]:
            - generic [ref=e28]:
              - button "File" [ref=e29] [cursor=pointer]
              - button "Subir Archivo" [ref=e30] [cursor=pointer]
            - paragraph [ref=e31]: "Selected file:"
        - button "Añadir Educación" [ref=e33] [cursor=pointer]
        - button "Añadir Experiencia Laboral" [ref=e35] [cursor=pointer]
    - button "Enviar" [active] [ref=e36] [cursor=pointer]
    - alert [ref=e37]: "Error al añadir candidato: Failed to fetch"
```