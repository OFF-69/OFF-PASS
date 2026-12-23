# SecureCheck - Password Safety Awareness Tool

**Project:** SkillOrbit Cybersecurity Beginner Minor Project  
**Prepared by:** [Student Name]  
**Technology:** HTML5, CSS3, vanilla JavaScript  
**Execution:** Local browser application; no backend

## 1. Introduction

SecureCheck is a browser-based learning tool that checks basic characteristics of a fictional password sample. It displays a simple Weak, Moderate, or Strong category and gives practical suggestions to improve password habits. The project is intentionally limited to beginner programming and everyday cybersecurity awareness.

## 2. Objectives

- Understand common password-safety mistakes.
- Build a simple interface with HTML, CSS, and JavaScript.
- Use conditional statements and regular expressions to check sample characteristics.
- Display a clear assessment and practical suggestions.
- Test the application and explain its design and limitations.

## 3. Tools Used

| Tool | Purpose |
|---|---|
| HTML5 | Page structure, form, result and awareness content |
| CSS3 | Responsive dark interface and status styling |
| JavaScript | Input validation, character checks and result rendering |
| VS Code / Browser | Editing and local execution |
| Node.js test runner | Automated tests without external packages |

## 4. How the Tool Works

A user types fictional sample text and selects **Analyze sample**. JavaScript checks length and the presence of uppercase letters, lowercase letters, digits and symbols. It assigns a category, shows five checklist items, and generates improvement suggestions. Clear resets the page. Seven awareness tips cover long passphrases, unique passwords, MFA, personal information, password managers, not sharing passwords, and responding to security alerts.

### Classification rules

| Category | Rule |
|---|---|
| Weak | Fewer than 8 characters, or fewer than 2 character types |
| Moderate | At least 8 characters and at least 2 character types |
| Strong | At least 12 characters and at least 3 character types |

These are educational rules, not a guarantee of security. The tool does not query breach databases or provide a professional password audit.

## 5. Privacy and Safety

The application runs locally, uses no backend, and makes no outbound connections. It does not log or store sample passwords in browser storage or cookies. The page Content Security Policy blocks connections with `connect-src 'none'`. Only fictional sample values should be used during demonstrations.

## 6. Testing

The local submission bundle includes ten automated tests covering empty and invalid input, category boundaries, character detection, recommendations, result rendering, show/hide, and clear/reset. Run them with:

```bash
node --test tests/*.test.js
```

The final project handoff should also be opened manually in a local browser and checked with fictional samples before submission.

## 7. Learning and Conclusion

The project demonstrates conditional logic, regular expressions, event-driven interface updates, input validation, and privacy-conscious handling of sample input. AI assistance was used to draft source code, test cases, and documentation; the student should review the implementation and be ready to explain it. SecureCheck meets the core beginner scope while clearly communicating that its result is an educational estimate.

## 8. Submission Note

Replace **[Student Name]** with the required name. The PDF report and rendered UI previews are included in the downloadable submission ZIP. Those previews are not captured from a live browser session; replace them with real browser screenshots if runtime evidence is required.
