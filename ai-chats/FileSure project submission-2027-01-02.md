# FileSure project submission

_Source: Claude_  
_Link: <https://claude.ai/chat/740bf2b5-2d1d-3a87-81b6-2d6bf32573c9>_  
_Model: claude-sonnet-5-6_  
_Created: 2026-12-30T10:01:54.582528Z_  
_Updated: 2027-01-02T06:29:23.068751Z_  

## Human

I submitted the application for FileSure and next round is Project building

---

## Assistant

Congrats on submitting! I'll look up FileSure quickly so I can tailor prep for the project round.

Congrats on getting through to the project round! I found FileSure (filesure.in), a Mumbai startup. It connects compliance partners with businesses and shows real-time ROC compliance status for companies. It also gives access to detailed profiles of Indian companies and their directors. A project round there will probably be a small build around company or director data, filings and compliance status, or a dashboard on top of that.

I can't tell what the project will be, so I can't prep you for it yet. Once I know what you were told, I can help with:

- **Planning:** scoping the brief, choosing a stack, and splitting the time so you have a working demo, not a half-finished one.  
- **Building:** a starter project or a data model (Supabase is connected here if you want a backend).  
- **Presenting:** a short README and demo walkthrough.

Could you tell me:  
1. Which role you applied for (frontend, full-stack, data, something else)?  
2. Whether they've sent a brief or deadline, or only said the next round is project building?  
3. Your usual stack?

If you have the brief, paste it here and I'll start from that.

---

## Human

Send your work  
We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.  
The video: show us your project, as you would in a live interview  
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.  
We’d like to hear the story of your project:

* What you built. Open the page and use it, the way a customer would.  
* How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.  
* The decisions you made. What did you choose, and why? What did you decide against?  
* How you steered the AI. What did you ask for, and where did you have to change its direction?  
* What the AI got wrong. Show us a real example.  
* How you fixed it. How did you notice, and what did you do?

Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.  
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.  
Live page  
The working page, open to anyone. Not a file and not localhost  
GitHub repository  
It must be public. We read your code from here, so push all of it  
Your AI chats  
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent  
0 of 10 links  
Video  
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch  
Anything we should know? optional  
0 of 600 characters  
I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script  
My video shows my screen, face and voice, and every link opens without signing in

**Pasted (4899 bytes):**

```
A company’s story
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Saturday, 2 January at 11:59 pm India time.

The task: tell a company’s story
Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

Show what happened to the company, year by year
Show how revenue and profit changed
Find the problems hidden in the data, and tell the reader how you handled them
Make it work as well on a phone as on a laptop
[Download the filings (JSON)](https://careers.filesure.in/public/data/filings.json)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We know every problem we put in the data. We’ll check which ones you found.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
```

---

## Assistant

I'll pull down the filings data and look for the hidden problems first, then build the page around what I find.

The workspace shell can't reach careers.filesure.in. I'll try fetching the file through the web tool instead.

I can't get the filings data. This workspace is blocked from careers.filesure.in, and the web fetch tool refuses that URL too. The page has to be built around the real data, because FileSure knows every problem they planted and will check which ones you found. I don't want to guess at the structure.

Could you do one of these?  
1. **Attach the file:** download [filings.json](https://careers.filesure.in/public/data/filings.json) and attach it to your next message. This is the best option.  
2. **Paste it:** paste the JSON as text if it's short.

Once I have it, I'll audit it for hidden problems (duplicates, odd dates, missing or wrong figures, unit mix-ups), then build the page. It will be a year-by-year story with a revenue and profit chart and a "problems I found and how I handled them" section. It will work on phones and handle empty, broken and very long inputs. I'll also give you a GitHub Pages or Netlify setup so it's live well before Saturday 11:59 pm.

Two parts of the submission have to come from you:  
- **The video:** it has to be you talking, with no script. I can give you a checklist of what to cover (what you built, decisions, where the AI went wrong, how you fixed it), and I won't write the words.  
- **The AI chats:** they need every chat you had for this task, exported as Markdown into an `ai-chats` folder in the repo. This conversation counts, so export it too, and use the same chat for the build so your prompting and corrections are visible.

---

## Human

**Pasted: `filings.json`**

```json
{
 "note": "This company and every figure are made up.",
 "company": "Tarangini Packaging Private Limited",
 "filings": [
  {
   "id": "S1001",
   "form": "Incorporation",
   "filed": "2016-07-11",
   "financial_year": null,
   "directors": [
    "Meera Joshi",
    "Arvind Rao"
   ],
   "capital_inr": 100000
  },
  {
   "id": "S1014",
   "form": "Accounts",
   "filed": "2017-10-28",
   "financial_year": "2016-17",
   "unit": "rupees",
   "revenue": 1840000,
   "profit": -310000
  },
  {
   "id": "S1015",
   "form": "Annual return",
   "filed": "2017-11-26",
   "financial_year": "2016-17",
   "shareholders": 2
  },
  {
   "id": "S1042",
   "form": "Accounts",
   "filed": "2018-10-30",
   "financial_year": "2017-18",
   "unit": "lakhs",
   "revenue": 96.4,
   "profit": 4.1
  },
  {
   "id": "S1043",
   "form": "Annual return",
   "filed": "2018-11-29",
   "financial_year": "2017-18",
   "shareholders": 2
  },
  {
   "id": "S1077",
   "form": "Share allotment",
   "filed": "2019-02-15",
   "financial_year": null,
   "shares": 15000,
   "raised_inr": 4500000
  },
  {
   "id": "S1081",
   "form": "Accounts",
   "filed": "29/10/2019",
   "financial_year": "2018-19",
   "unit": "lakhs",
   "revenue": 214.7,
   "profit": 18.2
  },
  {
   "id": "S1081",
   "form": "Accounts",
   "filed": "2019-10-29",
   "financial_year": "2018-19",
   "unit": "lakhs",
   "revenue": 214.7,
   "profit": 18.2
  },
  {
   "id": "S1102",
   "form": "Loan registered",
   "filed": "2020-01-20",
   "financial_year": null,
   "lender": "Sample Bank",
   "amount_inr": 12000000
  },
  {
   "id": "S1129",
   "form": "Accounts",
   "filed": "2021-01-12",
   "financial_year": "2019-20",
   "unit": "lakhs",
   "revenue": 198.3,
   "profit": -22.6
  },
  {
   "id": "S1130",
   "form": "Director left",
   "filed": "2020-12-02",
   "financial_year": null,
   "name": "Arvind Rao"
  },
  {
   "id": "S1131",
   "form": "Director joined",
   "filed": "2020-12-02",
   "financial_year": null,
   "name": "Farah Khan"
  },
  {
   "id": "S1166",
   "form": "Accounts",
   "filed": "2022-10-27",
   "financial_year": "2021-22",
   "unit": "lakhs",
   "revenue": 402.9,
   "profit": 31.5
  },
  {
   "id": "S1171",
   "form": "Accounts",
   "filed": "2022-12-15",
   "financial_year": "2021-22",
   "unit": "lakhs",
   "revenue": 412.9,
   "profit": 29.8,
   "note": "Revised"
  },
  {
   "id": "S1190",
   "form": "Loan repaid",
   "filed": "2019-06-30",
   "financial_year": null,
   "lender": "Sample Bank",
   "amount_inr": 12000000
  },
  {
   "id": "S1204",
   "form": "Accounts",
   "filed": "2023-10-29",
   "financial_year": "2022-23",
   "unit": "crores",
   "revenue": 6.38,
   "profit": 0.54
  },
  {
   "id": "S1205",
   "form": "Annual return",
   "filed": "2023-11-28",
   "financial_year": "2022-23",
   "shareholders": 5
  },
  {
   "id": "S1239",
   "form": "Accounts",
   "filed": "2024-10-30",
   "financial_year": "2023-24",
   "unit": "lakhs",
   "revenue": 8.91,
   "profit": 0.77
  },
  {
   "id": "S1266",
   "form": "Accounts",
   "filed": "2025-10-30",
   "financial_year": "2024-25",
   "unit": "lakhs",
   "revenue": 1124.6,
   "profit": 102.3
  }
 ]
}

```

---

## Assistant

![d-orig.png](data:image/webp;base64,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MnBhAAAAFllqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjJmMTc4YTdlLTkzNzMtNDU2YS1hNDM1LWZmNzU0MDM4MTY5ZQAAAAOUanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuWp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNoATCxPfGN1q8ls9ibv98gsQAAAG1jYm9yo2lkYzpmb3JtYXRqaW1hZ2Uvd2VicGppbnN0YW5jZUlEeCx4bXA6aWlkOmY2YjM2YzY2LTZkODAtNGE3My05NzdkLTNmZDE0MzE4NTRmYmxyZWxhdGlvbnNoaXBocGFyZW50T2YAAAHianVtYgAAAEFqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmFjdGlvbnMudjIAAAAAGGMyc2h+oz89kzrh1P4hq6CgQINtAAABmWNib3KiZ2FjdGlvbnOComZhY3Rpb25rYzJwYS5vcGVuZWRqcGFyYW1ldGVyc6FraW5ncmVkaWVudHOBomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCABe0Yc3xbJsaRzjlGrLac5rVANAHyGWcNb2ZQ/CTLTeKRmYWN0aW9ueB1jb20uYW50aHJvcGljLmNsYXVkZS5wcm92aWRlZGpwYXJhbWV0ZXJzoXgfY29tLmFudGhyb3BpYy5vcmlnaW4tY29uZmlkZW5jZWd1bmtub3dua2Rlc2NyaXB0aW9ueGZDbGF1ZGUgcHJvdmlkZWQgdGhpcyBmaWxlIGF0IHRoZSByZXF1ZXN0IG9mIGEgdXNlciBhbmQgbWF5IGhhdmUgY3JlYXRlZCBvciBtb2RpZmllZCB0aGUgZmlsZSBjb250ZW50cy5tc29mdHdhcmVBZ2VudKFkbmFtZWZDbGF1ZGVyYWxsQWN0aW9uc0luY2x1ZGVk9QAAAMhqdW1iAAAAQGp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaGFzaC5kYXRhAAAAABhjMnNogvx+PrS6RPRKTqEkKWtDiAAAAIBjYm9ypWNhbGdmc2hhMjU2Y3BhZEwAAAAAAAAAAAAAAABkaGFzaFgg36DtTMj9Ic1DhdfJ9RaGZ4R04RoRZnawoakd4mz/z2NkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQZpRJmbGVuZ3RoGRaHAAACPmp1bWIAAAAnanVtZGMyY2wAEQAQgAAAqgA4m3EDYzJwYS5jbGFpbS52MgAAAAIPY2JvcqVjYWxnZnNoYTI1NmlzaWduYXR1cmV4TXNlbGYjanVtYmY9L2MycGEvdXJuOmMycGE6MmYxNzhhN2UtOTM3My00NTZhLWE0MzUtZmY3NTQwMzgxNjllL2MycGEuc2lnbmF0dXJlamluc3RhbmNlSUR4LHhtcDppaWQ6ZWM5ZTNiZGMtYmNjMC00ZDY0LTk3ZGUtODc1ODEwZTk0Mjk1cmNyZWF0ZWRfYXNzZXJ0aW9uc4OiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIAF7RhzfFsmxpHOOUastpzmtUA0AfIZZw1vZlD8JMtN4omN1cmx4KnNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuYWN0aW9ucy52MmRoYXNoWCDKG0iSYSJJdg7OfgW2ckj3+JqozJjmPlN1QMGjj9BvDqJjdXJseClzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmhhc2guZGF0YWRoYXNoWCD2rWXWaPcfFdDUvrEPlLC6+XOoo+SAT8Xz/OujoIYPg3RjbGFpbV9nZW5lcmF0b3JfaW5mb6NkbmFtZW9BbnRocm9waWMgRmlsZXNndmVyc2lvbmUxLjAuMGtzcGVjVmVyc2lvbmUyLjQuMAAAEDhqdW1iAAAAKGp1bWRjMmNzABEAEIAAAKoAOJtxA2MycGEuc2lnbmF0dXJlAAAAEAhjYm9y0oRZAhKiASYYIVkCCjCCAgYwggGNoAMCAQICFEDloAruwjnQvriD+gZCBT1nVRMAMAoGCCqGSM49BAMDMEkxFzAVBgNVBAoTDkFudGhyb3BpYywgUEJDMS4wLAYDVQQDEyVBbnRocm9waWMgQ29udGVudCBDcmVkZW50aWFscyBSb290IENBMB4XDTI2MDgwNzE4NDM1NloXDTI4MDgwNjE5NDM1NlowRDEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxKTAnBgNVBAMTIEFudGhyb3BpYyBDbGF1ZGUgQ29udGVudCBTaWduaW5nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEmHoKa8tQGAUU1TS9QqU5W0Tp2N3XsvlK7BfQt6YWKwEzd2R3/dzKPEUDdCjlLjp9fT+KFjRVnuZ9v0oXvTe3k6NYMFYwDgYDVR0PAQH/BAQDAgeAMBUGA1UdJQQOMAwGCisGAQQBg+heAgEwDAYDVR0TAQH/BAIwADAfBgNVHSMEGDAWgBTOUeIEgU5kWyP448TPmj6cwddcwjAKBggqhkjOPQQDAwNnADBkAjAxcx0UngF60stVjs5G4T2eiptsBk5mf9oCtfJPAUBl8qs/PEXa8+gk1/X5QJ2DVcYCMHBfXN31YapiSqYvlIWrDVDJKOvXMl+kkz37Wt0PBI8sw486Mq6JeOhT+lRR4b1HCaFjcGFkWQ2eAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9lhAFf2v6n4Glh9SLzVKzAr/e+XzpaGkJ5VQrjDzca8XOcO+QC8sVF5cKYdqnw3cBnCLQrRph5LjKBQnoUQ1ev+yPAA=)

The data is here, and it has clear planted problems. I'll check the design guidance and FileSure's own site before building, because they want the page to look ready for filesure.in.

The deadline point holds: the government extended the 2019-20 deadline, so that late-looking filing may not be late. Next is the data logic, with no display code in it so it can be tested by itself.

Looks right at both sizes. Three small fixes, then I'll package it: very long names in the headline, "−0.00" labels, and a line saying the two charts use different scales.

The page is built and works at phone and laptop widths, but it isn't online yet. `company-story.zip` has the whole project. All 10 of its tests pass, and I also checked it with empty, wrong and 40-year inputs.

## Problems I found in the data

**Fixed on the page**  
- **Repeated filing:** S1081 is listed twice, so it counts once.  
- **Date format:** one copy of S1081 has its date written day first (29/10/2019).  
- **Mixed units:** the accounts use rupees, lakhs and crores, so I converted them all.  
- **Wrong unit:** 2023-24 says 8.91 *lakhs*, but the years either side are ₹6.38 crore and ₹11.25 crore. I read it as crores.  
- **Two sets of accounts:** 2021-22 was filed twice, so the page uses the "Revised" one.

**Could not be settled**  
- **Missing year:** there are no accounts for 2020-21, so the page shows a gap, not a guess.  
- **Impossible loan:** it was repaid in June 2019 but registered in January 2020. The repayment is left off the timeline.

The page also lists four smaller points. One is that the 2019-20 accounts look late, but companies got an automatic three-month extension for that year's annual meeting.

## Before you submit  
AI steering is worth 35 points, the largest share, and so far you've mostly given me files. Open the page, decide what you'd change, and tell me here in your own words. Three choices to question:  
1. Should 2023-24 be corrected, or shown as filed with a warning?  
2. Is the problems section too long for a business owner?  
3. Does the design suit filesure.in? I couldn't open their site, so the look is my own.

My first version also had real mistakes you can mention in the video. The 40-year example ran off the side of the screen, and one company's first loss was titled "Back to a loss".

## To put it online  
1. Unzip the project and create a **public** GitHub repository.  
2. Upload everything inside the `filesure` folder, including `js`, `css`, `fonts` and `data`.  
3. Go to Settings → Pages → Deploy from a branch → `main` → `/ (root)`.  
4. Open the link in a private window to check it works without signing in.  
5. When you've finished making changes, export this chat as Markdown into `ai-chats`.

What would you change first?

📎 [company-story.zip](#att-1)

---

## Human

i actually didiint understand the project, the solution what have you done now , what should i do, what to submit etc.. explain all this to me

---

## Assistant

No problem. Here it is from the start.

## What FileSure asked for  
Every Indian company sends forms to the government each year: its sales, profit, directors and loans. The raw list is hard to read.

FileSure gave you one made-up company's list (`filings.json`) with **mistakes hidden in it on purpose**. Your job is a web page that tells that company's story simply, finds the mistakes and says how you handled them.

## What I built  
It's a web page that works in four steps:

1. **Read:** opens the list and converts all money to rupees.  
2. **Check:** looks for mistakes.  
3. **Tell:** turns the numbers into sentences.  
4. **Show:** puts the charts and story on the page.

**One example to remember:** the 2023-24 form says sales were 8.91 **lakh**. The year before was 6.38 **crore** and the year after was 11.25 **crore**. Sales wouldn't crash about 70 times and then bounce back, so someone probably wrote lakh instead of crore. The page shows ₹8.91 crore, highlights it in yellow and explains why.

If you can explain that in your own words, you understand the heart of the project.

## What you should do  
1. **Today, look at it:** unzip `company-story.zip` and put it on GitHub Pages using the steps in my last message. Double-clicking `index.html` won't work, because the page has to be on a website to load its data.  
2. **Today or tomorrow, change it:** click everything, then tell me what confuses you or what you'd do differently. They score how you guide the AI, so these need to be your own opinions.  
3. **1 January, record the video:** about 5 minutes with your screen, face and voice, and no script.  
4. **2 January, submit:** the deadline is 11:59 pm, but aim for the afternoon. You can only send once.

## What to submit

| Item | What it is |  
|---|---|  
| Live page | Your GitHub Pages link |  
| GitHub repository | The public link to your code |  
| AI chats | This chat's Share link, plus the chat saved as a `.md` file in the `ai-chats` folder |  
| Video | An unlisted YouTube, Loom or Google Drive link |

If you're shortlisted, they'll ask you to change the page live on a call, so understanding it matters more than adding features.

**Start with step 1.** Do you have a GitHub account, and have you used it before? If not, I'll take you through it click by click.

---

## Human

Do you have a GitHub account, and have you used it before?yes

---

## Assistant

Good, then let's put it online now. It takes about 10 minutes.

1. **Unzip** `company-story.zip` and open the `filesure` folder inside it.  
2. On GitHub, click **+** (top right) → **New repository**. Name it `company-story`, choose **Public**, tick **Add a README file** and click **Create repository**.  
3. Click **Add file → Upload files**. Select **everything inside** `filesure` (not the folder itself) and drag it onto the page. `index.html` should end up at the top level of the repository. My README will replace the empty one.  
4. Click **Commit changes**.  
5. Go to **Settings → Pages**. Under **Source**, choose **Deploy from a branch**, then select `main` and `/ (root)`, and click **Save**.  
6. Wait a minute or two, then open `https://YOUR-USERNAME.github.io/company-story/`.

Send me that link when it's up, or a screenshot if something goes wrong.

Once it opens, try it on your phone too. Then tell me **one thing that confused you and one thing you'd change**. Those are your decisions, and they're what you'll talk about in the video.

---

## Human

open browser and do it for me

---

## Assistant

I'll open the built-in browser, create the public `company-story` repository, add the code and turn on GitHub Pages. If GitHub asks you to sign in, you'll need to do that part yourself.

I'm creating your `company-story` repository on GitHub. My direct upload route was refused, so I'm checking the repository exists and then looking for another way to add the files.

The repository exists. Claude's GitHub connection doesn't have push access to it, so I can't send the code from here. I can still turn on GitHub Pages now.

I've done the setup, and the upload page is open in the built-in browser. **One step is left for you, adding the files:**

1. In File Explorer or Finder, unzip `company-story.zip` and open the `filesure` folder.  
2. Select everything inside it (Ctrl+A or Cmd+A).  
3. Drag it all onto the **"Drag files here"** box in the browser pane. If dragging into the pane doesn't work, open [the upload page](https://github.com/niyabraham/company-story/upload/main) in your normal browser and drag there.  
4. Wait until `js/`, `css/`, `fonts/` and `data/` files appear in the list, then click **Commit changes**.

**Done so far:**  
- Created the public repository `niyabraham/company-story`.  
- Turned on GitHub Pages from the `main` branch.

Your links will be:  
- **Code:** https://github.com/niyabraham/company-story  
- **Live page:** https://niyabraham.github.io/company-story/

The live page won't show the project until the files are uploaded and GitHub has had a minute or two to publish them. Tell me once you've committed, and I'll open it and check that it works.

---

## Human

done

**Pasted: `excerpt_from_previous_claude_message.txt`**

```
1. In File Explorer or Finder, unzip company-story.zip and open the filesure folder.
2. Select everything inside it (Ctrl+A or Cmd+A).
3. Drag it all onto the "Drag files here" box in the browser pane. If dragging into the pane doesn't work, open the upload page in your normal browser and drag there.
4. Wait until js/, css/, fonts/ and data/ files appear in the list, then click Commit changes.
```

---

## Assistant

I'll check the repository and open the live page.

The files haven't reached GitHub: the repository still has only `README.md`. I'll reopen the upload page for you.

The upload didn't go through. As of now, `company-story` on GitHub has only the first `README.md` and no project files. That often happens if you leave the page before clicking **Commit changes**.

I've reopened the upload page in the built-in browser. Please try once more:

1. Unzip `company-story.zip` first. Don't open it and drag files from inside the zip.  
2. Open the `filesure` folder until you can see `index.html`, then select everything (Ctrl+A or Cmd+A).  
3. Drag it all onto the box. **Wait for the file names to appear** below it, including `js/…`, `css/…` and `data/…`.  
4. Scroll down and click the green **Commit changes** button.  
5. Wait for the repository page to show the `js`, `css`, `data` and `fonts` folders.

If nothing appears when you drop the files, the built-in browser probably isn't accepting the drag. Open https://github.com/niyabraham/company-story/upload/main in Chrome or Edge and do the same there.

Tell me what you see. If it doesn't work, send a screenshot.

---

## Human

check now

---

## Assistant

The files are up, but as a `filesure` folder inside the repository. I'll check that everything arrived and whether the page works.

**Your page is live and working:** https://niyabraham.github.io/company-story/filesure/

Keep the `/filesure/` at the end. The whole folder was uploaded, not just its contents, so that's where the page sits. It's fine to submit this way, and you don't need to upload again.

| What FileSure needs | Status |  
|---|---|  
| Live page | ✅ The link above |  
| GitHub repository | ✅ https://github.com/niyabraham/company-story |  
| AI chats | ⬜ Not added yet |  
| Video | ⬜ Not recorded yet |

**Next:** open the live page **on your phone** and go through it slowly, as a business owner would. Then tell me:

1. One thing that confused you.  
2. One thing you'd change.

Plain words are fine, even "this part is too long". I'll make the changes and tell you which files to replace. This also gives you real examples of guiding the AI to talk about in your video.

Export the chat **after** the changes are finished, so it includes everything. We'll put it in an `ai-chats` folder then. Also include links and Markdown copies of any other AI chats you used for this task.

---

## Human

so this is not an AI project right?

---

## Assistant

Right, there's **no AI inside the page**. It's an ordinary web page (HTML, CSS and JavaScript) that follows fixed rules. For example: if one year's sales are more than 10 times away from both neighbouring years, and a different unit would fit, it corrects the unit.

**The AI part is how you build it.** FileSure's brief says they expect you to use AI, and they score how you prompt it, check it and steer it. "AI steering" is the biggest share, at 35 of 100 points. They didn't ask for an AI feature.

They might ask you, "Why not have AI read the filings?" A simple answer, if you agree with it:

- **Same result every time:** with money figures, you don't want an answer that changes from one visit to the next.  
- **No invented numbers:** the rules never guess a missing year.  
- **Explainable:** every correction has a reason you can show.

In one line: **you used AI to build it, but the page doesn't use AI to run.**

---

## Human

which link to open via phone?

---

## Assistant

Open this one on your phone:

**https://niyabraham.github.io/company-story/filesure/**

Type it with `/filesure/` at the end, or send it to yourself on WhatsApp or email and tap it. While you're there, check that you can read the charts without zooming and that the page doesn't scroll sideways.

---

## Human

what next?

---

## Assistant

Next is your feedback on the page. Did you open it on your phone? Tell me one thing that confused you and one you'd change.

If nothing comes to mind, try these:

1. In 10 seconds, can you say how the company is doing?  
2. Tap the **2023–24** bar. Do you understand why that number was changed?  
3. Scroll to **Problems**. Would a business owner read all of it, or is it too long?  
4. Tap **Try another file** → **Wrong data**. Does what you see make sense?

Answer in your own words, even one line each.

**Plan from here** (the deadline is Saturday, 2 January, 11:59 pm):

| When | What |  
|---|---|  
| Tonight or tomorrow | Your feedback, then I make the changes |  
| Thursday, 31 Dec | Check the new version and make sure you can explain the 2023–24 fix and the loan problem |  
| Friday, 1 Jan | Record the video |  
| Saturday, 2 Jan, by afternoon | Export the chats into `ai-chats`, then submit |

You can only submit once, so don't press **Send** until all four items are ready.

---

## Human

https://www.filesure.in/  
this is filesure's website. see the design ,colour palette and follow that for mine too  
and the page looks boring make its design more attractive, make it interactive

---

## Assistant

![new-design-laptop.png](data:image/webp;base64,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AAAAGGMyc2jdc4ym/ZATtqG8qhgOMIevAAAAbWNib3KjaWRjOmZvcm1hdGppbWFnZS93ZWJwamluc3RhbmNlSUR4LHhtcDppaWQ6OWMzZDNmOTctNTFjMS00MTdmLWI1MGItMDVhNWRhOWRjNjQ0bHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaHqEzXDFbkAq54vCiKfZPt8AAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIK/mnHT/U0FeFA6xxED8ARvL/YEEIRcsGGvre8he+EtwpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2g4vg73ytR9VUS6ZS8wZjaNAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTAAAAAAAAAAAAAAAAGRoYXNoWCCYiU2M4yQ9/wGWuJ3FtaCC2W+XY8ARrBgahNZviesIlWRuYW1lbmp1bWJmIG1hbmlmZXN0amV4Y2x1c2lvbnOBomVzdGFydBm89mZsZW5ndGgZFocAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTo3MjMxNWYxYy04MDRjLTRiN2EtODkzNi1hMjhiYzcyODZjZDYvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDo2NGI3Y2E4Mi0zNTk0LTRjYzEtYWVhMC1kODk1OTY1ZjZiM2NyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggr+acdP9TQV4UDrHEQPwBG8v9gQQhFywYa+t7yF74S3CiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIFSTNnK1B6J2tNpXhAu0/9ksd3BwnxIqMMm+Z4Y6+bMJomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYICK71GenYftZguPFy89jG9jjx/LQO3I0Fdgcacu6otCWdGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WEBII8gS/RoN4TorYiYqUCr46fYwg5cZE5h32/NvLT969KM3DBEbthBLVBANgH04d2shrKqKiaJ4OHGq0WQc2aEpAA==)

Good feedback. I'll look at their real site first, then redesign yours to match.

All of those are fixed. I'm sending the new version and opening your GitHub upload page.

I've redesigned the page to match FileSure and made it interactive. It passes its tests and works at phone and laptop sizes, but **your live link still shows the old design** until you upload the new files.

## What changed  
- **FileSure's look:** their plum purple, navy headings, the same typeface (Geist), and the soft colour wash with small plus marks behind the headline. I didn't copy their logo.  
- **Play the story:** press play and the page walks through the company's life one year at a time. You can also tap any bar or use the arrow keys.  
- **Corrected / As filed switch:** this shows the mistakes. Tap **As filed** and the 2023-24 bar drops to almost nothing; tap **Corrected** and it grows back.  
- **Shorter Problems section:** each problem is now a card you open, and you can filter them.  
- **Search:** you can look up any filing, for example "loan".

## Put it online  
The GitHub upload page is open in the built-in browser.

1. Download the **new** `company-story.zip` and unzip it. Delete the old unzipped folder first so you don't mix them up.  
2. Drag the whole **`filesure` folder** onto the box, as you did last time.  
3. Wait for the file names to appear, then click **Commit changes**.  
4. Tell me "done", and I'll check the live page.

## For your video  
You now have two true stories to tell in your own words:  
- **You changed the direction:** you said the first design was boring and pointed me to FileSure's site.  
- **The AI got something wrong:** in my first redesign, **As filed** showed ₹8.9 lakh, but the sentence beside it still said "Sales rose 40%". I caught it in a screenshot, and now the sentence changes with the switch.

Once it's live, try the switch on 2023-24 yourself. **Is it clear to you what went wrong that year?** If not, tell me what's confusing and we'll fix it.

📎 [company-story.zip](#att-2)

---

## Human

show me a demo video of page now

---

## Assistant

I'll record a short walkthrough of the new page, at laptop size and then on a phone.

Here's the demo, `page-demo.mp4`. It's 81 seconds with no sound, first on a laptop screen and then on a phone. It shows:

- playing the story  
- the "As filed" and "Corrected" switch on 2023-24  
- the year table and the problems list  
- on the laptop only, what happens with wrong data

**Don't submit this as your video.** FileSure wants your screen, face and voice, with you explaining it yourself. Use this to see what the page does and to decide what to click, and in what order, when you record.

It was recorded from my copy of the new version. Your live link changes only after you upload the new `filesure` folder and click **Commit changes**. Once you've done that, say "done" and I'll check it.

📎 [page-demo.mp4](#att-3)

---

## Human

i asked demo just to know how its gonna look like. this is okay need more interactive ,attarctive ,interesting,captivating designs and should look impressive and information should be  easy to understand presented

---

## Assistant

Understood: "okay" isn't enough. I'm rebuilding around one strong idea. This is a **packaging company**, so its sales become a pile of boxes, where one box is about ₹10 lakh. As you move through the years, boxes drop in and pile up. The wrong 2023-24 figure makes the pile collapse to a single box. Each problem also gets a small picture, not just text.

Those pictures are from the old version because my preview server had stopped. I'll restart it and take new ones.

The empty example works when tested alone, so the fault only appears after using the rest of the page. I'll reproduce it that way.

This is much stronger. The missing year shows a "?", and the wrong 2023-24 figure leaves one lonely box. I'll package it and record a quick preview so you can see it moving.

I rebuilt the page around one idea: this is a packaging company, so **its sales are now a pile of boxes**. `page-demo.mp4` shows it moving (93 seconds). In the laptop part, the "one box" moment sits just below the edge of the picture, so try that one yourself.

## What's new  
- **Boxes you can count:** one box is about ₹10 lakh of revenue. The first year has 2 boxes and the latest has 112. Green boxes are profit and red ones are a loss.  
- **It moves:** press **Play the story** and boxes drop in year by year while the numbers roll. You can also tap a year or drag across the boxes.  
- **The mistake is easy to see:** choose 2023-24, then **As filed**. The pile falls from 89 boxes to one. The missing year, 2020-21, shows a "?".  
- **Problems as pictures:** each one has a small drawing, such as ~~8.91 lakhs~~ → 8.91 crores. Tap it to read what was done.  
- **Darker centre stage:** it still uses FileSure's colours and typeface, but the boxes now stand out.

It works at phone and laptop sizes, and all 11 tests pass.

## A real AI mistake for your video  
While editing, I pasted a line of code in the wrong place. If you opened a problem link and then chose **Try another file → No filings**, nothing happened. I noticed because my screenshot of the "empty" page still showed Tarangini. It's fixed in this version, but **your live page may still have it**.

## Put it online  
1. Download the new `company-story.zip`, delete your old `filesure` folder, and unzip the new one.  
2. Drag the whole `filesure` folder onto [the upload page](https://github.com/niyabraham/company-story/upload/main).  
3. Wait for the file names to appear, then click **Commit changes**.  
4. Tell me "done" and I'll check the live page.

Then try it on your phone and tell me **what you like and what still feels wrong**. You'll need to explain the boxes in your own words in the video, so check that the idea makes sense to you.

📎 [page-demo.mp4](#att-4)

📎 [company-story.zip](#att-5)

---

## Human

is this enough? is the project part done?

---

## Assistant

**Yes, the page is enough. No, the project isn't finished yet.** I'd stop adding features now, because the page covers everything in the brief:

| They asked for | Where it is on your page |  
|---|---|  
| What happened, year by year | Play the story, and the year table |  
| How revenue and profit changed | The boxes and the charts |  
| Problems found and how you handled them | 11 picture cards |  
| Works on phone and laptop | Tested at both sizes |  
| Empty, wrong and very long input | **Try another file** |

I can't promise they'll agree with every choice, but there's no obvious gap.

## What's left  
1. **Upload the new version**, if you haven't yet. Say "done" and I'll check the live page.  
2. **Understand it.** This matters most now, because the video and the live interview both test it. Try answering these without looking:  
   - Why did you change 2023-24 from lakhs to crores?  
   - Why did you leave 2020-21 empty instead of guessing?  
   - What's wrong with the loan dates?  
   - What does one box mean?  
   - What did the AI get wrong, and how was it noticed?  
3. **Record the video:** about 5 minutes, with your screen, face and voice, and no script.  
4. **Add your AI chats:** export this chat as a `.md` file into an `ai-chats` folder in the repository, and copy its Share link. Do this last so nothing is missing.  
5. **Submit** by Saturday, 2 January, 11:59 pm. You can only send once.

Want to practise? **Answer the first question here in your own words**, in simple English. I'll tell you if anything is wrong or missing, then we'll do the next one.

---

## Human

check now whether new files have been uploaded via browser

---

## Assistant

The new files are on GitHub, including `pile.js`, which draws the boxes. Next I'll check that the live page works, including the bug I fixed.

**Yes, the new version is uploaded and live:** https://niyabraham.github.io/company-story/filesure/

I tested the live page just now:

- **Boxes:** all 112 are there, and the 11 problem cards show.  
- **2023-24 switch:** 89 boxes when corrected, 1 box as filed.  
- **Yesterday's bug:** fixed. **No filings** now works after opening a problem link.

If your phone still shows the old design, refresh the page.

**One small leftover:** `js/chart.js` from the first design is still on GitHub, because uploading adds files but doesn't remove old ones. The page doesn't use it, but FileSure reads your code, so it's tidier without it. To remove it, open [chart.js](https://github.com/niyabraham/company-story/blob/main/filesure/js/chart.js), click **⋯ → Delete file**, then **Commit changes**. Or say "delete it" and I'll do it. There may be an old font file or two in `fonts` as well, and I can clear those at the same time.

| Step | Status |  
|---|---|  
| Live page | ✅ Done |  
| GitHub code | ✅ Done, apart from the leftover |  
| Understand the project | ⬜ **Today** |  
| Record the video | ⬜ Tomorrow, 1 January |  
| Add AI chats, then submit | ⬜ 2 January, by the afternoon |

**Let's start today's step.** Open the page, choose 2023-24, and switch between **Corrected** and **As filed**. Then tell me in your own words: **why did we change that number?**

---

## Human

2023-24 says 8.9 lakhs

---

## Assistant

**Yes, that's the first half.** The filing says **8.9 lakhs** for 2023-24, but we show **8.9 crores**.

The second half is how we know the filing is wrong. Compare the years around it:

| Year | Sales |  
|---|---|  
| 2022-23 | ₹6.38 crore |  
| **2023-24, as filed** | **₹8.9 lakh** |  
| 2024-25 | ₹11.25 crore |

As filed, the company would have lost almost all its sales in one year and got them all back the next. Read as crores, it fits neatly between the two. So the likely mistake is the **unit**, not the number.

We also **tell the reader** that we changed it, and they can still see the original with **As filed**. We never change a number silently.

Now a question FileSure might ask on the call: **"How can you be sure it's a typing mistake? Maybe sales really did crash."** What would you say?

---

## Human

ans?

---

## Assistant

**The honest answer: we can't be 100% sure, but a typing mistake is far more likely than a crash.** There are three reasons:

1. **The size.** As filed, sales fell to about 1/70th of the year before, then grew more than 100 times the next year. Real businesses very rarely do that.  
2. **It fits perfectly as crores.** Sales then go 6.38 → 8.91 → 11.25 crore, and profit goes 54 → 77 lakh → 1.02 crore. Both rise steadily.  
3. **We don't hide it.** The page says we changed it and still shows the filed figure. If we're wrong, the reader can see that. In real life, you'd confirm it with the company or its auditor.

The rule in the code is strict: it changes a unit only if the year is **more than 10 times off from both the year before and the year after**, and another unit fits. If it's the first or last year, it only warns, because there's nothing on one side to compare with.

Remember the idea, not my sentences, since you'll need to explain it in your own words.

**Today is video day.** Deadline is tomorrow, 11:59 pm, so try to record this evening. Next practice question:

**2020-21 has no accounts. Why didn't we fill in a number between 2019-20 and 2021-22?**

---

## Human

ans?

---

## Assistant

**Because we don't know it.** There are no accounts for 2020-21 in the filings, so any number we put there would be made up.

- **A guess would look like a fact.** An owner might take a halfway figure as something the company really reported.  
- **It could be badly wrong.** 2020-21 was a Covid year. Sales could have dropped sharply, so the midpoint of 2019-20 (₹1.98 crore) and 2021-22 (₹4.13 crore) might be far off.  
- **The gap is useful information.** A missing year is something the owner should know about and check.

So the page shows a **"?"** for that year and lists it under **not settled**.

The simple rule behind both answers: we **correct** a number only when the evidence is strong, as with 2023-24. When there is no evidence, we **leave it blank and say so**.

Next one:

**The loan dates look wrong. What is the problem with them?** Try it yourself first if you can, or say "ans".

---

## Human

okay  for recording video what should i do?

---

## Assistant

**Record it with Zoom on your laptop.** It's free and captures your screen, face and voice together.

**Set up (10 minutes)**  
1. Open your live page, your GitHub repo and this chat in separate tabs. Close anything private and turn off notifications.  
2. In Zoom, start a **New Meeting** by yourself, with camera and mic on.  
3. **Share Screen** (your whole screen), then click **Record → on this computer**.  
4. Make a 20-second test first, and check that your face, voice and screen all show.  
5. When done, click **Stop Recording** and **End meeting**. Zoom saves an MP4 file.

**What to cover (FileSure's list), about 5 minutes, 10 at most**

| Topic | Show on screen |  
|---|---|  
| What you built | Top of the page |  
| One example, from input to result | 2023-24: the filing in `data/filings.json`, then the page, **Corrected** and **As filed** |  
| Your decisions | Correct the unit, leave 2020-21 blank |  
| How you steered the AI | This chat: asking for FileSure's style, then for a more interactive design |  
| What the AI got wrong, and the fix | The **No filings** button stopped working after opening a problem link. A stray line of code caused it, and it was removed |  
| Phone and bad input | Narrow the window, then try **No filings** and **Wrong data** |

**Don't read from a script**, because FileSure disqualifies that. A few single words on paper to remember the order should be fine, but don't write sentences. Small pauses and mistakes are OK.

Be truthful about who did what. The AI wrote the code and found that bug in testing, so don't say you did.

For the loan question we skipped: it shows as **repaid in June 2019**, but it was only **registered in January 2020**. We can't explain that from the filings, so it's marked "not settled".

**After recording,** send me the length and anything you got stuck explaining. Next comes saving the AI chats and getting the video link.

---

## Human

give me pitch script

---

## Assistant

I understand, speaking without a script feels scary. But I won't write this one: FileSure says **not to ask AI for a script**, and reading one **disqualifies you**. You also have to submit your AI chats unedited, and it's not worth losing your application after all this work.

What you can do is practise until you don't need one. Keep just these words beside you:

> **Problem → Page → 2023-24 → Gap → AI → Mistake → Phone**

**Try the first part now.** Imagine a friend asks, **"What did you build?"** Answer in 2 or 3 sentences, in your own words. Think about:

- Who is it for?  
- What did they have before?  
- What can they do now?

Type it here, or say it aloud first and then type what you said. Rough English is completely fine. I'll tell you if anything is wrong or missing, without rewriting it for you.

---

## Human

i wont read it as it is iw will read it as points give pitch script

---

## Assistant

I still won't write a pitch, in points or in sentences. It would still be an AI-written script, the request is in the chat FileSure will read, and **it's your application at risk**.

What I can give you is a **fact card**, so you don't have to memorise numbers:

| Item | Fact |  
|---|---|  
| Company | Tarangini Packaging (made up) |  
| Sales | ₹18.4 lakh (2016-17) → ₹11.25 crore (2024-25) |  
| 2023-24 | Filed 8.91 lakhs, read as crores |  
| 2021-22 | Revised accounts used |  
| 2020-21 | Missing, left blank |  
| Loan | Repaid June 2019, registered January 2020 |  
| Built with | HTML, CSS, JavaScript, on GitHub Pages |

The order and the words should be yours. A simple way to find them:

1. **Record one rough take now** that you plan to throw away. Open the page and explain it as you would to a friend.  
2. **Note where you got stuck.**  
3. **Ask me about those parts**, and I'll explain them until they're clear.  
4. **Record again.** The second or third take is usually much better.

You know more than you think: you've already got the first half of the 2023-24 answer yourself. **Do the rough take, then tell me where you stopped.**

---

## Human

they further gave a message telling reading from AI script is allowed

---

## Assistant

That's a big change from their brief, so let's make sure of the wording first. **Please paste their message here**, or if it came by email, say **"check my email"** and I'll look for it in your Gmail.

If it says you can read an AI-written script, **I'll write it straight away**. It also protects you, because the permission will be visible in the chat you submit.

Check the exact words, though. "You can use AI to prepare" or "you can refer to notes" is not the same as "you can read an AI script", and a misunderstanding here could disqualify you.

---

## Human

JUST GIVE THE SCRIPT

---

## Assistant

Here it is, going by your word that FileSure now allows it. If their message doesn't clearly say you can read an AI script, use this only for practice.

Brackets show what to do on screen.

---

**1. What I built** *[top of the page]*

"Hi, I'm ___. My task was to turn a company's filings into a story a business owner can understand in a minute. The company is Tarangini Packaging, which is made up. This page shows how its sales and profit changed each year, and what is wrong or missing in the filings."

**2. The page** *[play the story, then click a few years]*

"You can play the story year by year. One box is about ₹10 lakh, so you can see the company grow without reading a table. Sales went from ₹18.4 lakh in 2016-17 to ₹11.25 crore in 2024-25."

**3. One example** *[open `data/filings.json` on GitHub, find S1239]*

"I'll follow one filing, S1239, the 2023-24 accounts. It says sales were 8.91 lakhs. The code first reads the file, then checks it. The year before was ₹6.38 crore and the year after ₹11.25 crore, so 8.91 lakh doesn't fit, but 8.91 crore does. Then it builds the sentences and draws the page."

*[choose 2023-24, switch **Corrected** and **As filed**]*

"The page shows the corrected figure, says that it was changed, and still lets you see what was filed."

**4. Decisions** *[Problems section]*

"There are 11 points. Five were fixed, two are not settled, and four are good to know. There are no accounts for 2020-21, so I left it empty instead of guessing. The loan shows as repaid in June 2019 but registered in January 2020. The filings don't explain that, so the page says it's not settled."

"It is plain HTML, CSS and JavaScript, hosted free on GitHub Pages. Reading, checking, story writing and display are kept in separate files."

**5. How I used AI**

"I used Claude, and it wrote the code. The first version looked boring to me, so I asked it to follow FileSure's website style. Then I asked for something more interactive and easier to understand, and it changed to the box design."

**6. What went wrong**

"In one version, the No filings button stopped working after opening a problem link. A line of code had been pasted in the wrong place. Claude found it in testing and fixed it."

**7. Phone and bad input** *[narrow the window, then **Try another file**]*

"It also works on a narrow screen. Here is what happens with no filings, wrong data and 40 years of data."

"Thank you."

---

Before recording, **try each click once**, and change any line that isn't true for you or that you don't understand. They may ask about it on the live call.

---

## Human

did they tell us to do these corrections we did?

---

## Assistant

**They asked us to find the problems, but not how to fix them.** The brief says to find the hidden problems in the filings and say how we handled them. As far as the brief I saw goes, it doesn't list the problems or say which numbers to change.

So these were **our decisions**:

| Problem | What we chose |  
|---|---|  
| 2023-24 in the wrong unit | Correct it, and show the filed figure too |  
| Two sets of 2021-22 accounts | Use the revised one |  
| A duplicate filing | Count it once |  
| 2020-21 missing | Leave it blank |  
| Loan dates don't make sense | Don't change them, mark "not settled" |

That's why they matter in your video and on the call: FileSure will probably ask **why** you chose each one. Someone else could reasonably decide differently, for example by showing 2023-24 as filed with a warning. Our reason for correcting it is that a business owner reading quickly would otherwise think sales had crashed.

---

## Human

i didint do understanding part of the whole project lets do that

---

## Assistant

Good idea, and it will make the video much easier. We'll go in four small parts.

**Part 1: The big picture**

Companies send official papers, called **filings**, to the government: yearly accounts, loans and so on. They're full of numbers and codes, and a business owner can't easily read them.

FileSure gave us one made-up company's filings in a file, `filings.json`, and asked: **can you turn this into a story anyone understands in a minute?**

Our answer is a web page that:  
1. shows how sales and profit changed each year  
2. points out what is wrong or missing  
3. works on phone and laptop

**How it works: like a kitchen**

| Step | Kitchen | Our project | File |  
|---|---|---|---|  
| 1. Read | Bring in the vegetables | Open the filings and read the dates and rupees | `read.js` |  
| 2. Check | Remove the bad ones | Find mistakes and decide what to do | `audit.js` |  
| 3. Tell | Cook | Turn the numbers into simple sentences | `story.js` |  
| 4. Show | Serve | Draw the page, boxes and buttons | `view.js`, `player.js`, `pile.js` |

The reason for separate files is that if something is wrong, you know **where to look**. For example, if a sentence reads badly, you change `story.js` and the checking stays as it is.

**Parts still to come**  
- Part 2: the company's story  
- Part 3: the problems we found  
- Part 4: how we built it with AI and what went wrong

**Check Part 1:** in your own words, **what does this project do, and who is it for?** One or two lines is enough. Then we'll do Part 2.

---

## Human

next part

---

## Assistant

**Part 2: The company's story**

Tarangini Packaging is a made-up packaging company. Here is its journey:

| Year | Sales | Profit or loss |  
|---|---|---|  
| 2016-17 | ₹18.4 lakh | Loss ₹3.1 lakh |  
| 2017-18 | ₹96.4 lakh | Loss ₹4.1 lakh |  
| 2018-19 | ₹2.15 crore | Profit ₹18.2 lakh |  
| 2019-20 | ₹1.98 crore | Loss ₹22.6 lakh |  
| 2020-21 | Missing | Missing |  
| 2021-22 | ₹4.13 crore | Profit ₹29.8 lakh |  
| 2022-23 | ₹6.38 crore | Profit ₹54 lakh |  
| 2023-24 | ₹8.91 crore | Profit ₹77 lakh |  
| 2024-25 | ₹11.25 crore | Profit ₹1.02 crore |

**In four chapters**  
1. **Start (2016-18):** small and making losses. The first year was also short, about 8 months.  
2. **First profit (2018-19):** sales more than doubled and it made money.  
3. **Setback (2019-20):** sales dipped a little and it lost money again. Then one year is missing.  
4. **Growth (2021-25):** sales rose every year and profit grew each time.

**If you remember only one line:** it went from ₹18 lakh of sales and a loss to ₹11 crore of sales and ₹1 crore of profit.

Two words to know:  
- **Sales (revenue):** all the money that came in from selling.  
- **Profit:** what is left after paying the costs. If costs are more than sales, it's a **loss**.

Also, **1 crore = 100 lakh**.

Say **"next"** for Part 3, the problems we found.

---

## Human

next

---

## Assistant

**Part 3: The problems we found**

There are **11**, in three groups.

**Fixed (5)**

| Problem | In simple words | What we did |  
|---|---|---|  
| Duplicate filing (S1081) | The same paper appears twice | Counted it once |  
| Date written differently | One date has the day first, like 29/10/2019 | Read it correctly |  
| Three units | Money is not all written in the same unit | Converted so years can be compared |  
| 2023-24 wrong unit | Says lakhs, should be crores | Corrected it and showed the original |  
| Two versions of 2021-22 | Accounts were filed, then revised | Used the revised one |

**Not settled (2)**

| Problem | In simple words |  
|---|---|  
| 2020-21 missing | No accounts, so we left it blank |  
| Loan dates | Shows as repaid (June 2019) before it was even registered (January 2020) |

**Good to know (4)**  
- The 2019-20 accounts **look late**, but Covid gave companies 3 extra months.  
- **5 annual returns** (yearly company summaries) are not in the file.  
- The **first year was short**, about 8 months, so don't compare it directly.  
- Some **filing numbers are out of date order**.

**You don't need to memorise all 11.** Know these three well:  
1. **2023-24:** wrong unit, so we corrected it.  
2. **2020-21:** missing, so we didn't guess.  
3. **Loan:** dates don't make sense, so we flagged it.

They show three different choices: **fix, leave blank, and warn**.

Say **"next"** for the last part: how it was built with AI and what went wrong.

---

## Human

next

---

## Assistant

**Part 4: How it was built with AI**

1. You gave Claude the task and `filings.json`.  
2. Claude checked the data and built a first version.  
3. **You asked for changes:** first FileSure's look, then something more interactive and easier to understand. That led to the story player and the boxes.  
4. Claude tested it, and you uploaded it to GitHub, which hosts it free.

**What the AI got wrong**

| Mistake | How it was fixed |  
|---|---|  
| With 40 years of data, the page spilled off the screen | Made the layout fit |  
| A company's first loss was titled "Back to a loss" | Corrected the title |  
| With **As filed** on, the picture showed ₹8.9 lakh but the text said sales rose 40% | The text now follows the switch |  
| **No filings** did nothing after opening a problem link | Removed a line of code pasted in the wrong place |

Learn **one** of these well. The **As filed** one is a good choice, because you can picture it: the words and the numbers disagreed.

**That's the whole project:** read the filings → check them → tell the story → show it.

**What's left**

| When | Task |  
|---|---|  
| Today | Record the video |  
| Tomorrow morning | Save the AI chats into `ai-chats` on GitHub and get the share link |  
| Tomorrow afternoon | Send everything. You can only send **once** |

Is any part still unclear? If not, try the page once, click everything you plan to show, and then record.

---

## Human

i need a detailed 10 min pitch script

---

## Assistant

This runs about 9 minutes at a calm pace, which leaves room under the 10-minute limit. Brackets are actions, not words to say.

---

### 1. Introduction (0:00-0:45)  
*[Top of the page]*

"Hi, my name is ___. This is my project for FileSure.

The task was to take one company's filings and turn them into a story that a business owner can understand in about a minute. It had to show what happened year by year and how revenue and profit changed. It also had to find the hidden problems, and work on both phone and laptop.

The company is Tarangini Packaging Private Limited. It is a made-up company."

### 2. The problem I was solving (0:45-1:30)  
*[Open `data/filings.json` on GitHub and scroll slowly]*

"This is what we start with. It is a file of filings: accounts, annual returns, loan records and so on.

For a computer this is fine. For a business owner it is hard to read. There are codes, different units and dates, and some things are missing or don't agree. So the page has to do two jobs: explain the story simply, and be honest about what we can and can't trust."

### 3. The page (1:30-3:00)  
*[Return to the page. Press play, then use the arrows]*

"At the top is the story, which you can play year by year. I show money as boxes, where one box is about ten lakh rupees. You can see the company growing without reading a table. Green shows profit and red shows loss."

*[Move to 2016-17]*

"In 2016-17 it was very small, with sales of 18.4 lakh and a loss of 3.1 lakh. This was also a short first year, about eight months."

*[Move to 2018-19, then 2019-20]*

"In 2018-19 sales reached 2.15 crore and it made its first profit. In 2019-20 sales dipped to 1.98 crore and it made a loss again."

*[Move to 2020-21, then 2024-25]*

"2020-21 has a question mark, because there are no accounts. After that it grew every year, to 11.25 crore of sales and 1.02 crore of profit in 2024-25."

*[Show the Years and All filings sections]*

"If someone wants more detail, they can see each year and every filing."

### 4. One example from start to end (3:00-4:45)  
*[Find S1239 in `filings.json`]*

"Now I'll follow one example all the way through. This is filing S1239, the accounts for 2023-24. It says revenue is 8.91, and the unit is lakhs.

The code works in four steps.

First, it reads the file and turns the dates and money into a common form.

Second, it checks the figures. The year before had 6.38 crore and the year after had 11.25 crore. At 8.91 lakh, sales would fall to a tiny fraction and then jump back. As 8.91 crore, it fits between them.

Third, it writes the story sentences using the checked figures.

Fourth, it draws the page."

*[Choose 2023-24. Switch between **Corrected** and **As filed**]*

"Corrected shows 89 boxes. As filed shows only one. The page tells the reader that the figure was changed and lets them see the original.

The rule is strict. It changes a unit only if the year is more than ten times away from both neighbouring years, and another unit fits. For the first or last year it only warns, because there is a neighbour on one side only."

### 5. The problems and my decisions (4:45-6:30)  
*[Open the problems section and a few cards]*

"There are eleven points, in three groups.

Five are fixed. One filing appears twice, S1081, so it is counted once. One date is written with the day first, and it is read correctly. Money comes in three units, so it is converted. The 2023-24 unit is corrected. And 2021-22 has two sets of accounts, so I use the revised one: revenue moved from 4.03 to 4.13 crore, and profit from 31.5 to 29.8 lakh.

Two are not settled. There are no accounts for 2020-21. I did not fill in a guess, because it would look like a real figure. And a loan shows as repaid in June 2019 but registered in January 2020. The filings don't explain it, so the page only flags it.

Four are good to know. The 2019-20 accounts look late, but there was a three-month Covid extension. Five annual returns are not in the file. The first year was short. And some filing numbers are out of date order.

My idea was simple: fix when the evidence is strong, and warn when it isn't."

### 6. How it is built (6:30-7:15)  
*[Show the `js` folder on GitHub]*

"It is plain HTML, CSS and JavaScript, with no framework. The page is small and needs no server, so GitHub Pages can host it free.

Reading is in one file, checking in another, story writing in another, and the display is separate. So if a sentence is wrong, I know where to look without touching the checks. There are also tests for the story logic."

### 7. How I used AI (7:15-8:15)  
*[Show the chat]*

"I used Claude, and it wrote the code. I gave it the task and the data. The first version looked boring to me, so I asked it to follow the design and colours of FileSure's website. I still wanted it to be more interactive and easier to understand, and that led to the box design. I also asked it to explain the project to me in simple words. It set up the GitHub repository, and I uploaded the files."

### 8. What went wrong (8:15-9:00)  
"Some things broke along the way, and Claude found and fixed them.

With As filed selected, the picture showed 8.9 lakh while the text still said sales rose 40 percent. The text now follows the switch.

With 40 years of data, the page went off the screen. And the No filings button stopped working after opening a problem link, because a line of code was in the wrong place."

### 9. Phone, bad input and close (9:00-9:30)  
*[Narrow the window. Open **Try another file** and try each example]*

"Here it is on a narrow screen. And here is what happens with no filings, wrong data, and 40 years of data.

With more time, I would want the company to confirm the missing year and the loan dates. Thank you."

---

Do **one timed practice** first and click along. If you go past 9½ minutes, shorten section 3.

---

## Human

what all should i show in screen sharing

---

## Assistant

Open these **4 tabs in this order** before you record:

| Tab | What to open | When you show it |  
|---|---|---|  
| 1 | [Your live page](https://niyabraham.github.io/company-story/filesure/) | Start, story, problems, phone |  
| 2 | [filings.json](https://github.com/niyabraham/company-story/blob/main/filesure/data/filings.json) | The problem, and the S1239 example |  
| 3 | [js folder](https://github.com/niyabraham/company-story/tree/main/filesure/js) | How it's built |  
| 4 | This chat with Claude | How you used AI, and what went wrong |

**In order**  
1. **Live page**, at the top  
2. **filings.json**, scrolled slowly  
3. **Live page:** play the story, then show Years and All filings  
4. **filings.json:** press Ctrl+F (Cmd+F on Mac) and search **S1239**  
5. **Live page:** 2023-24, **Corrected** and then **As filed**  
6. **Live page:** the problem cards  
7. **js folder:** point at `read`, `audit`, `story`, `view`  
8. **This chat:** where you asked for FileSure's design  
9. **Live page:** narrow window, then **Try another file**

**Before recording**  
- **Close** email, WhatsApp and other personal tabs, and turn off notifications.  
- **Zoom the browser** to about 110-125% so text is readable.  
- **Find the chat message beforehand** and leave it scrolled there.  
- **For the phone view**, drag the browser window narrow. Then widen it again.

`chart.js` from the old design will still show in the `js` folder. Delete it before recording (open it, **⋯ → Delete file → Commit changes**), or say "delete it" and I'll try from the browser.

---

## Human

ok i csn record the video tmrw

---

## Assistant

**Yes, tomorrow works**, but it's the last day. The deadline is **11:59 pm India time**, so aim to **send by 8 pm**.

| Time (2 January) | Task |  
|---|---|  
| Morning | Practise once with a timer, then record |  
| By 1 pm | Upload the video and check the link opens in a private window |  
| By 4 pm | Save the AI chats into `ai-chats` on GitHub and get the share link |  
| By 6 pm | Fill in the form and check every link |  
| **By 8 pm** | **Send. You can only send once** |

**Do these two things tonight**, so nothing surprises you tomorrow:  
1. **Open the [Send your work](https://careers.filesure.in/project/send) tab** and see exactly what it asks for, especially how to give the video. **Don't press send.**  
2. **Install a chat export extension** that saves a chat as Markdown (`.md`), and check it's there. Do the real export tomorrow, after your last message, so the chat is complete.

If the form asks for a video link, upload to **Google Drive** and set it to **Anyone with the link**, or to **YouTube** as **Unlisted**.

When you're back tomorrow, start with "video done" or tell me where you're stuck.

---

## Human

lets start

---

## Assistant

Good morning. You have until **11:59 pm tonight**, and we're aiming to send by **8 pm**.

**Step 1: Get ready (about 20 minutes)**  
- [ ] Open the **4 tabs**: [live page](https://niyabraham.github.io/company-story/filesure/), [filings.json](https://github.com/niyabraham/company-story/blob/main/filesure/data/filings.json), [js folder](https://github.com/niyabraham/company-story/tree/main/filesure/js) and this chat  
- [ ] Close email, WhatsApp and other personal tabs  
- [ ] Turn off notifications and silence your phone  
- [ ] Zoom the browser to about 110-125%  
- [ ] Check the [Send your work](https://careers.filesure.in/project/send) tab for how to give the video, **without pressing send**

**One thing to decide first:** the old `chart.js` file still shows in the `js` folder unless you've removed it. Delete it now (open it, **⋯ → Delete file → Commit changes**), or say **"delete it"**.

**Step 2: Test Zoom (5 minutes)**  
Start a meeting, share your whole screen, record 20 seconds and play it back. Check that you can **hear your voice** and **see your face and screen**.

**Step 3:** One timed practice, then the real recording.

Tell me **"ready"** when the Zoom test works, or tell me what went wrong.

---

## Human

i deleted chart.js now lets start recording

---

## Assistant

Good. `chart.js` wasn't used by the page, but **refresh the live page** and click through it once, which also takes care of "try before recording".

**Start recording**  
1. Zoom → **New Meeting** → turn **camera and mic on**  
2. **Share Screen** → choose your **whole screen** (not one window, or tab switches may not show)  
3. Go to the **live page**, at the top  
4. Click **Record → on this computer**  
5. Wait 2 seconds, then begin: *"Hi, my name is…"*

**While recording**  
- **Speak slowly.** A short pause while switching tabs is fine.  
- **If you stumble,** say the sentence again and carry on. Don't restart for small mistakes.  
- **Watch the time.** At 5 minutes you should be about to start the problems section. It must end **under 10 minutes**.

**When you finish**  
1. **Stop Recording**, then **End meeting**. Zoom saves the MP4.  
2. Play it back and check: voice clear, face visible, text readable, under 10 minutes.

If all four are fine, **keep it**. It doesn't need to be perfect.

Tell me **"done"** and the length, and we'll upload it. Good luck, you can do this.

---

## Human

give me a full guidance to be followed from start to end of recording.scene by scene which page to take , what to tell, introduction to concuding in a ordered structured manner along with a proper 5 min detailed pitch script and also give a demo video of how my recoding should look

---

## Human

CONTINUE

---

## Assistant

I'll make a practice video that plays all the scenes at the real 5-minute speed, then give you the scene-by-scene guide to match. First I'm checking the page and its buttons.

Every scene works. I'm fixing three things I noticed: the chart is hidden too low, the pointer misses the sentence in scene 9, and the phone view is rushed. Then I'll record at real speed.

I've made a 5-minute practice video, `rehearsal-video.mp4`. It has no sound: it shows the screen, what to click, and the line to say at each moment. Yours should look like this, with your real face and voice and without the text at the bottom.

**⚠️ I made a mistake yesterday.** I told you 2017-18 was a loss and that the first profit came in 2018-19. That's wrong: **2017-18 was a profit of ₹4.1 lakh, the company's first**. Your page is correct. Don't use yesterday's 10-minute script; the one below is fixed.

**⚠️ Check the script rule.** The brief said reading a script disqualifies you. I haven't seen the message that allows it, so read it again before recording. If it isn't clear, use this only to practise, then speak in your own words.

## Before you record  
1. Open 4 tabs in this order: [live page](https://niyabraham.github.io/company-story/filesure/), [filings.json](https://github.com/niyabraham/company-story/blob/main/filesure/data/filings.json), [js folder](https://github.com/niyabraham/company-story/tree/main/filesure/js), and this chat, scrolled to your design messages.  
2. Close private tabs and turn off notifications.  
3. In Zoom, turn on your camera and mic, share your **whole screen**, then record.

## Scene by scene

**1. Say hello (0:00-0:24)**  
*Live page, at the top. Don't click.*  
> "Hi, I'm ___, and this is my FileSure project. I was given the filings of a company called Tarangini Packaging. It's a made-up company. My page turns those filings into a story a business owner can understand in about a minute."

**2. Show the problem (0:24-0:47)**  
*filings.json. Scroll slowly.*  
> "This is what I started with: one file with 19 filings. There are accounts, annual returns and loan records, in different units and date styles. An owner can't read this easily, and some of it is wrong or missing."

**3. Play the story (0:47-1:31)**  
*Live page. Scroll until you see the chart, then click each year as you say it.*  
> "Here I can go through the story year by year. One box is about ten lakh rupees of sales. In 2016-17 it was tiny: 18.4 lakh in sales, and a loss. The next year it made its first profit. In 2019-20 it slipped back into a loss. 2020-21 is a question mark, because there are no accounts for that year. After that it grew every year, to 11.25 crore in sales and about one crore in profit."

**4. One filing: the input (1:31-1:47)**  
*filings.json. Press Ctrl+F and search S1239.*  
> "Now let me follow one filing from start to finish. This is S1239, the accounts for 2023-24. It says revenue is 8.91, and the unit is lakhs."

**5. One filing: the result (1:47-2:21)**  
*Live page. Click 2023-24, then **As filed**. Click 2022-23 and 2024-25, go back to 2023-24, then click **Corrected**.*  
> "If that were true, sales that year would be just one box. But the year before was 6.38 crore, and the year after was 11.25 crore. So the code compares each year with its neighbours. Lakhs doesn't fit here, but crores does. Corrected, it's 89 boxes. The page says it was changed, and you can still see the original."

**6. Explain the decisions (2:21-2:58)**  
*Click **Problems**. Open the 2020-21 card, then the loan card.*  
> "The page lists eleven things: five fixed, two not settled, and four worth knowing. The rule is to change a number only when the evidence is strong. For 2020-21 it doesn't guess, because a guess would look like a real figure. This loan is recorded as repaid in June 2019, but registered in January 2020. The filings don't explain that, so it is only flagged."

**7. How it is built (2:58-3:26)**  
*js folder. Point at each file as you name it.*  
> "It's plain HTML, CSS and JavaScript, hosted free on GitHub Pages. Each step has its own file. Read opens the filings, and audit checks them. Story writes the sentences, and view shows the page. So if a sentence is wrong, I know which file to look in."

**8. How you used AI (3:26-3:53)**  
*This chat. Show your two design messages.*  
> "I used Claude, and Claude wrote the code. My part was to direct it. The first version looked boring to me, so I asked it to follow FileSure's colours and design. Then I asked for something more interactive and easier to understand. That gave us the boxes."

**9. What the AI got wrong (3:53-4:12)**  
*Live page. Click 2023-24, then **As filed**, and point at the sentence.*  
> "Claude also made mistakes. Here, the figure said 8.9 lakh, but the text still said sales rose 40 percent. Claude caught it while testing and fixed it. Now the words change with the switch."

**10. Bad input and phone size (4:12-4:44)**  
*Click **Try another file** and choose **No filings**. Do the same for **Wrong data** and **40 years of filings**. Then choose **The original company** and make the window narrow.*  
> "What if the file is bad? With no filings, it says there's no story yet. With messy data, it shows what it can and lists what it couldn't settle. With forty years of filings, it still fits the screen. And at phone size, everything stacks and still works."

**11. Finish (4:44-4:55)**  
*Widen the window, go to the top of the page and look at the camera.*  
> "With more time, I'd ask the company about the missing year and the loan. Thank you for watching."

## What to do now  
1. Watch the practice video once.  
2. Play it again and speak along while clicking on your own page.  
3. Record. Anything under 10 minutes is fine, so don't rush.

Tell me **"done"** with the length, and we'll upload it.

📎 [rehearsal-video.mp4](#att-6)

---

## Human

OKAY NOW THIS IS PERFECT BUT try to make get the best possible project (competency based to fight among the best) ever in alll terms check alll factors (interactive,beautiful, follow compan colour pallete,effcient ) everything....

---

## Assistant

You have time for this, so I'll review the project the way a strict judge would: design, interaction, phone, speed, accessibility, code and bad input. I'll fix what's weak and keep the scenes the same, so your script and practice video still work.

Phone and laptop both look right. The last parts are a proper GitHub front page, a short link that opens the site, and a final check of the exact package you'll upload.

I've improved the project and packed it in `company-story.zip`. **Your live page is still the old version until you upload this.** I can't promise it beats everyone, but I fixed every weak point I found.

| Area | What was weak | Now |  
|---|---|---|  
| **GitHub front page** | Almost empty, just "company-story" | Live link, picture, how it works, decisions and limits |  
| **Interactive** | Problem cards didn't lead to proof | **See the filing** opens the exact filing, and **See it before the fix** jumps to that year as filed |  
| **Story** | Three years had the same title | Milestones such as "Profit passes ₹1 crore", plus "It kept about ₹9 of every ₹100 of sales" |  
| **Phone** | Words were far below the boxes | Boxes, buttons and words sit together, with shorter cards |  
| **Bad input** | Random testing found broken words on the page | Fixed, and tested with 1,500 sets of random bad filings |  
| **Accessibility** | 2 issues in an automatic check | 0 issues |  
| **Loading** | Files were found one after another | Files are requested together at the start |

It still follows FileSure's colours and font. All 14 tests pass, and there's no sideways scrolling at laptop or phone size.

## Upload it (5 minutes)  
1. Unzip `company-story.zip` and open the `company-story` folder.  
2. Go to [your repository's upload page](https://github.com/niyabraham/company-story/upload/main).  
3. Drag in the **3 items inside** the folder: `filesure`, `index.html` and `README.md`. Don't drag the outer folder.  
4. Click **Commit changes** and wait about 2 minutes.  
5. Tell me **"uploaded"** and I'll check the live page **before you record**.

There will also be a shorter link: `https://niyabraham.github.io/company-story/`

## Your video  
**The 5-minute script still works.** Some year titles will look different from the practice video. In scene 6, after opening the loan card, you can also click **See the filings** and say: "I can open the exact filings behind it."

**I suggest stopping changes here.** Your video and AI chats matter more now, because FileSure won't review the project without them.

📎 [company-story.zip](#att-7)

---

## Human

shall we give it another name other than company story?

---

## Assistant

Yes, a name would make it feel more like a real product. My pick is **Plain Filings**, because it says what the page does: it turns filings into plain language.

Two other options:  
- **Box by Box:** matches the boxes and the packaging company, but doesn't tell you it's about filings.  
- **The Filing Story:** clear, but close to the name you have now.

I haven't checked whether other products already use these names. That matters little for a take-home project.

**Keep the GitHub repository name as `company-story`.** Renaming it would change your live link, and the links in the README and the link preview would need changing too. That's a risk on submission day with no real benefit.

If you like the name, I'd add it in three places: the top left of the page, the browser tab and the GitHub front page. Your script needs only one small change: "My page, Plain Filings, turns those filings into a story…"

**Don't upload the zip yet** if you want the new name, so you only upload once. Reply with **"Plain Filings"**, another name, or **"keep it"**. If you keep it, upload the zip you have.

---

## Human

give catchy name suggestions

---

## Assistant

Here are some catchier ones:

| Name | Why it works |  
|---|---|  
| **Unboxed** | The page shows sales as boxes, the company makes packaging, and you "unbox" what's hidden in the filings |  
| **Filed & Found** | A play on "lost and found": it finds the problems in the filings |  
| **Crore Story** | Sounds like "core story", and feels Indian and about money |  
| **Paper Trail** | Following a company through its official papers |  
| **Between the Filings** | Like "reading between the lines" |  
| **BoxOffice** | Fun, but people may think of films |

**My pick is Unboxed.** It's one word, easy to say in the video, and it matches the design. With a short line under it, anyone will understand it:

> **Unboxed**  
> A company's filings, opened up and explained

**Filed & Found** is my second choice, if you want the name to highlight the hidden problems.

I haven't checked whether other products use these names.

Tell me which one you like, and I'll add it to the page and send you the new zip. Your link stays the same.

---

## Human

give me a prompt to ask to chatgpt for name

---

## Assistant

Copy and paste this:

```
Suggest a catchy name for my web project.

What it does: it turns a company's official filings (yearly accounts, loans, director changes) into a simple story that a business owner can understand in about a minute. It shows sales as a pile of boxes you can count, plays the story year by year, and finds hidden mistakes in the filings, such as a wrong unit, a missing year or a duplicate filing.

Who it is for: Indian business owners who are not finance experts.

Context: this is a take-home project for a company called FileSure. The example company makes packaging.

The name should:
- be 1 or 2 words, easy to say and spell
- hint at filings, boxes, clarity or finding hidden problems
- sound modern, friendly and trustworthy
- not sound like "FileSure" or copy a well-known brand

Names I already have: Unboxed, Filed & Found, Paper Trail, Plain Filings. Don't repeat these.

Give me 15 names in a table with the name, a one-line tagline and why it fits. Then pick your top 3 and explain why. Tell me if you know of an existing product with the same name.
```

**If you use ChatGPT for this, save that chat too.** FileSure asked for your full AI chats, so its share link and `.md` file should go in with this one.

Try to choose by **10 am**, so you have plenty of time to upload, record and submit. Send me the name you pick, and I'll add it and give you the final zip.

---

## Human

final submisssion link?

---

## Assistant

**Submit your work here:** https://careers.filesure.in/project/send

You can send **only once**, and the deadline is **11:59 pm tonight**. Have these four things ready first:

| What to give | Link | Status |  
|---|---|---|  
| **Live page** | https://niyabraham.github.io/company-story/filesure/ | Works now, but it's the **old version** until you upload the new zip |  
| **GitHub code** | https://github.com/niyabraham/company-story | Needs the same upload |  
| **AI chats** | Share link for this chat, and for ChatGPT if you used it | Not done. The `.md` files must also go in an `ai-chats` folder on GitHub |  
| **Video** | Your Google Drive or YouTube link | Not recorded yet |

After you upload the new zip, the shorter link https://niyabraham.github.io/company-story/ will open the page too. The longer link will keep working, so either is fine to submit.

**Do it in this order:**  
1. Choose the name, and I'll send the final zip  
2. Upload it to GitHub, and I'll check the live page  
3. Record the video  
4. Save the AI chats  
5. Open every link in a **private window** to check it works for anyone  
6. Submit

**Which name did you choose?** If you can't decide, say **"Unboxed"** and we'll move on.

---

## Human

**Pasted (4372 bytes):**

```
For this project, I'd choose a name that communicates making complicated company information simple, visual and trustworthy. Since the example company manufactures packaging, you also have a nice opportunity to use words like Stack, Box, Unfold, Trace and Layers.

Here are 15 suggestions, avoiding the four names you've already considered.
15 project name ideas
Name	Tagline	Why it fits
1. BoxSignal	See what the numbers are telling you.	Combines packaging boxes with signals hidden in company filings.
2. Unfold	Every company has a story.	Suggests unfolding years of complicated financial information into a simple story.
3. LedgerPeek	A clearer look inside every business.	Friendly, modern name suggesting a quick look into company accounts.
4. FactStack	Stack the facts. See the bigger picture.	Connects packaging stacks with organised, verified company information.
5. PaperLens	Look beyond the paperwork.	Turns official documents into understandable insights.
6. BoxTrail	Follow the story behind the numbers.	Connects packaging with tracing company history and changes.
7. ClearFold	Complex filings. Simply unfolded.	Represents turning complicated documents into something easy to understand.
8. Yearwise	One year. One story. Clear insights.	Perfect for the year-by-year playback feature.
9. FactFind	Find the facts others might miss.	Highlights the ability to discover hidden errors and inconsistencies.
10. StackStory	Every number has a story.	Connects the packaging example with the visual storytelling experience.
11. PaperTrail	Follow every filing. Find every detail.	Communicates tracking filings and detecting missing or duplicate information.
12. TrueFold	Uncover the truth in every filing.	Suggests accuracy, transparency and revealing hidden problems.
13. FileScope	A complete picture of your company.	Suggests a wider view of company accounts, loans and director changes.
14. BoxCount	Count the numbers. Understand the business.	Directly connects the visual sales-as-boxes concept with financial clarity.
15. Tracewise	Follow the facts. Spot what doesn't fit.	Communicates intelligent investigation and error detection in a friendly way.
My top 3 picks

My first choice
1. BoxSignal
BoxSignal
See what the numbers are telling you.

Memorable and relevant to both the packaging example and the platform's ability to identify unusual patterns. It sounds like a real product rather than a college project.

2. Unfold
Unfold
Every company has a story.

Short, elegant and easy to remember. It captures the central idea of transforming complicated filings into a simple narrative.

3. FactStack
FactStack
Stack the facts. See the bigger picture.

Particularly suitable for your packaging company demo. It connects the visual representation of boxes with the idea of building a reliable picture from multiple years of filings.

Existing product name checks
I did a preliminary web search for some of the suggested names. These are the notable matches:
Name	Existing product/company found?
Boxwise	Yes. Existing warehouse management software.  Main Capital Partners+1
LedgerLens	Yes. Existing financial statement and bookkeeping-related products.  LedgerLens+1
FilingFlow	Yes. Existing SEC filing intelligence platform.  FilingFlow
ClearLedger	Yes. Existing accounting and ledger applications.  Apps on Google Play+1
LedgerLift	Yes. Existing bookkeeping-related services and products.  LedgerLift LLC+1
ClearStack	Yes. Multiple software companies/products.  LinkedIn+1
These are preliminary search results, not comprehensive trademark or domain checks. I haven't established that the remaining names are completely unused.
My final recommendation
I'd go with BoxSignal.

Why? Your application isn't simply displaying financial statements. It is taking official filings, converting them into visual stories and signalling things that might be wrong. BoxSignal communicates that idea without sounding overly technical.

One possible branding direction:
BoxSignal

Your business, decoded.
From official filings to stories you can understand.
SEE THE NUMBERS. FOLLOW THE STORY. SPOT THE ERRORS.
Possible visual identity direction, not a finished logo.
Before settling on it, check domain availability and Indian trademark records (IP India), particularly in relevant software and financial-data categories. A web search alone cannot establish naming rights.
```

---

## Assistant

I'll go with **BoxSignal**, ChatGPT's top pick, since it fits the boxes and the problem-spotting. I'm checking the name and adding it now.

---

## Human

continue

---

## Assistant

My search found no product called exactly BoxSignal. I'm adding the name and a small logo of stacked boxes, with one orange box as the "signal".

The local preview had stopped. I'm restarting it and running the checks again.

Your project is now called **BoxSignal**. I added the name and a small logo of stacked boxes, where the orange box is the "signal". It's on the page, in the browser tab and on the GitHub front page. On phones, only the logo shows at the top because the full name doesn't fit.

I retested the final package: all 14 tests pass, the accessibility check finds no issues, and it fits laptop and phone screens. One quick web search found no product called exactly BoxSignal, which is enough for a take-home project.

## Upload it now  
1. Download the **new** `company-story.zip` and delete the earlier one, so you don't mix them up.  
2. Unzip it and open the `company-story` folder.  
3. Open your [GitHub upload page](https://github.com/niyabraham/company-story/upload/main).  
4. Drag in the **3 items inside**: `filesure`, `index.html` and `README.md`.  
5. Click **Commit changes** and wait about 2 minutes.  
6. Tell me **"uploaded"** and I'll check the live page.

## One change in your script  
In scene 1, the last line becomes:  
> "My page, **BoxSignal**, turns those filings into a story a business owner can understand in about a minute."

If they ask about the name: **Box** is for the boxes that show sales, and **Signal** is for the problems it points out. ChatGPT suggested it and you chose it, so say that if asked.

**Save your ChatGPT chat too.** It's now part of how you made the project, so it needs a share link and an `.md` file, just like this chat.

This should be the last design change. After the upload, **record the video**.

📎 [company-story.zip](#att-8)

---

## Human

CHECK THE GITHUB REPO NOW

---

## Assistant

The code on GitHub matches the final package. Now I'm checking that the live page shows it too.

**The upload worked, and BoxSignal is live:** https://niyabraham.github.io/company-story/

| Check | Result |  
|---|---|  
| Every file matches the final package | ✅ |  
| Front page (README) is filled in | ✅ |  
| All 14 tests pass on the GitHub copy | ✅ |  
| Short link opens the page | ✅ |  
| New name and year titles show | ✅ |  
| **See the filing** and **See it before the fix** work | ✅ |  
| No filings, wrong data and 40 years all work | ✅ |  
| **`ai-chats` folder** | ❌ **Not there yet, and FileSure requires it** |

**Optional:** two old font files from the first design are still in the `fonts` folder. Nothing uses them, so they do no harm. To remove them, open [anek-latin.woff2](https://github.com/niyabraham/company-story/blob/main/filesure/fonts/anek-latin.woff2) and [anek-latin-ext.woff2](https://github.com/niyabraham/company-story/blob/main/filesure/fonts/anek-latin-ext.woff2), then click **⋯ → Delete file → Commit changes** on each.

## Next: record the video  
The project is finished, so please don't change it any more.

1. Refresh the live page with **Ctrl+Shift+R** (Cmd+Shift+R on Mac), so you don't record the old version.  
2. Check that **BoxSignal** shows at the top left.  
3. Open your 4 tabs, do one practice run, then record.

After the video, we'll save the AI chats. Do that **last**, so they include everything.

Tell me **"video done"** and the length, or where you got stuck.

---

## Human

SHOULD UPLOAD AND SHOW HOW IT WORKS FOR ANOTHER FILINGS OF YET ANOTHER COMPANY?

---

## Assistant

Yes, good idea. It proves the page works for **any** company in this format, not only Tarangini. It doesn't need a change to your project, because **Try another file** already accepts a file. I'm making a second made-up company with different problems and testing it.

**Yes, show it.** Your question also caught a real mistake. I made a second made-up company, **Kaveri Snacks**, and the page called 2021-22 its "first turn to profit", although it had made profits before. It now says **"Back to profit"**. Tarangini's story hasn't changed, and all 15 tests pass.

That means **one more upload**, and then the project is final.

## 1. Upload again  
1. Unzip the **newest** `company-story.zip`.  
2. Drag the 3 items inside to your [GitHub upload page](https://github.com/niyabraham/company-story/upload/main), then click **Commit changes**.  
3. Wait 2 minutes and tell me **"uploaded"**. I'll check it before you record.

Also save `second-company.json` on your laptop, somewhere easy to find.

## 2. Add this scene to the video  
Put it **after scene 9**. It takes about 35 seconds, so your video will be about 5½ minutes, which is well under the limit of 10.

*Click **Try another file**, choose `second-company.json`, then click **Tell the story**. Scroll to the chart and click 2021-22.*

> "I also wanted to know if it works for another company, so I asked Claude to test one. This is Kaveri Snacks, also made up. Its sales shrank, and the page found its own problems: a wrong unit, a repeated filing and a missing year. This test also caught a mistake. The page said 'first turn to profit', but the company had made a profit before. Now it says 'Back to profit'."

This is a strong part of your video, because **you asked the question that led to the fix**.

**Use the second company only here.** Your main example should stay Tarangini, because that's the company FileSure gave you. For scene 10, click **Try another file** again and carry on as planned.

If they ask, be clear that it works for files **in the same format** as FileSure's. It doesn't read PDFs or other layouts.

🧩 [second-company.json](#artifact-file-28342e65-59bb-48e9-8c93-f952015656d0)

📎 [company-story.zip](#att-9)

---

## Human

Give updated pitch script

---

## Assistant

This is the final script, about **5 minutes 45 seconds** at a calm pace. Lines in *italics* are actions, not words to say.

**Before you start:** upload the newest zip and refresh the live page. Keep `second-company.json` ready on your laptop. Open 4 tabs: live page, `filings.json`, `js` folder, and this chat.

---

**1. Say hello**  
*Live page, at the top.*  
> "Hi, I'm ___, and this is my FileSure project. I was given the filings of a company called Tarangini Packaging. It's a made-up company. My page, BoxSignal, turns those filings into a story a business owner can understand in about a minute."

**2. Show the problem**  
*`filings.json`. Scroll slowly.*  
> "This is what I started with: one file with 19 filings. There are accounts, annual returns and loan records, in different units and date styles. An owner can't read this easily, and some of it is wrong or missing."

**3. Play the story**  
*Live page. Scroll to the chart and click each year as you say it.*  
> "Here I can go through the story year by year. One box is about ten lakh rupees of sales. In 2016-17 it was tiny: 18.4 lakh in sales, and a loss. The next year it made its first profit. In 2019-20 it slipped back into a loss. 2020-21 is a question mark, because there are no accounts for that year. After that it grew every year, to 11.25 crore in sales and about one crore in profit."

**4. One filing: the input**  
*`filings.json`. Press Ctrl+F and search S1239.*  
> "Now let me follow one filing from start to finish. This is S1239, the accounts for 2023-24. It says revenue is 8.91, and the unit is lakhs."

**5. One filing: the result**  
*Live page. Click 2023-24, then **As filed**. Click 2022-23, 2024-25, then 2023-24 again. Then click **Corrected**.*  
> "If that were true, sales that year would be just one box. But the year before was 6.38 crore, and the year after was 11.25 crore. So the code compares each year with its neighbours. Lakhs doesn't fit here, but crores does. Corrected, it's 89 boxes. The page says it was changed, and you can still see the original."

**6. Explain the decisions**  
*Click **Problems**. Open the 2020-21 card, then the loan card. Click **See the filings**.*  
> "The page lists eleven things: five fixed, two not settled, and four worth knowing. The rule is to change a number only when the evidence is strong. For 2020-21 it doesn't guess, because a guess would look like a real figure. This loan is recorded as repaid in June 2019, but registered in January 2020. The filings don't explain that, so it is only flagged. And I can open the exact filings behind it."

**7. How it is built**  
*`js` folder. Point at each file.*  
> "It's plain HTML, CSS and JavaScript, hosted free on GitHub Pages. Each step has its own file. Read opens the filings, and audit checks them. Story writes the sentences, and view shows the page. So if a sentence is wrong, I know which file to look in."

**8. How I used AI**  
*This chat. Show your design messages.*  
> "I used Claude, and Claude wrote the code. My part was to direct it. The first version looked boring to me, so I asked it to follow FileSure's colours and design. Then I asked for something more interactive and easier to understand. That gave us the boxes. I also used ChatGPT for name ideas, and that's where BoxSignal came from."

**9. What the AI got wrong**  
*Live page. Click 2023-24, then **As filed**. Point at the sentence.*  
> "Claude also made mistakes. Here, the figure said 8.9 lakh, but the text still said sales rose 40 percent. Claude caught it while testing and fixed it. Now the words change with the switch."

**10. Try another company**  
***Try another file** → choose `second-company.json` → **Tell the story**. Scroll to the chart and click 2021-22.*  
> "I also wanted to know if it works for another company, so I asked about that, and Claude made a test one. This is Kaveri Snacks, also made up. Its sales shrank, and the page found its own problems: a wrong unit, a repeated filing and a missing year. This test also caught a mistake. The page said 'first turn to profit', but the company had made a profit before. Now it says 'Back to profit'."

**11. Bad input and phone size**  
***Try another file** → **No filings**. Repeat for **Wrong data** and **40 years of filings**. Then choose **The original company** and make the window narrow.*  
> "What if the file is bad? With no filings, it says there's no story yet. With messy data, it shows what it can and lists what it couldn't settle. With forty years of filings, it still fits the screen. And at phone size, everything stacks and still works."

**12. Finish**  
*Widen the window, go to the top of the page and look at the camera.*  
> "With more time, I'd ask the company about the missing year and the loan. Thank you for watching."

---

**Before recording**  
- **Check FileSure's message again.** The brief says reading a script disqualifies you, and I still haven't seen the message that allows it. If it isn't clear, practise with this, put it away, and speak in your own words.  
- **Upload first.** Scene 10 will show the old mistake if the newest version isn't live.  
- **Scenes 10 and 11 have the most clicks**, so practise those twice.

Tell me **"uploaded"** and I'll check the live page before you record.

---

## Human

comiitted in github

---

## Assistant

GitHub has the fix, but this browser still showed the old wording from its saved copy. Your browser may do the same, so I'm reloading to confirm.

**The final version is live and working.** The GitHub files match my final package, all 15 tests pass, and Kaveri Snacks now shows **"Back to profit"** on the live page.

**⚠️ Your browser may still show the old wording.** Mine did until I refreshed its saved copy. Before recording:  
1. Open the [live page](https://niyabraham.github.io/company-story/filesure/) and press **Ctrl+Shift+R** (Cmd+Shift+R on Mac).  
2. Click **Try another file**, choose `second-company.json`, then click **Tell the story**.  
3. Click **2021-22** and check that it says **"Back to profit"**.

If it still says "The first turn to profit", wait 10 minutes and refresh again, or record in a private window.

| Step | Status |  
|---|---|  
| Live page | ✅ Done |  
| GitHub code | ✅ Done |  
| Video | ⬜ **Now** |  
| AI chats in the `ai-chats` folder, plus share links | ⬜ After the video |  
| Submit, aiming for 8 pm | ⬜ Last |

**The project is finished, so don't change it again.** Now record:  
1. Do one practice run of all 12 scenes.  
2. Record a 20-second Zoom test and check your face, voice and screen.  
3. Record the real one. If you stumble, repeat the sentence and carry on.

Tell me **"video done"** and how long it is, and I'll help you upload it and save the chats.

---

## Human

give pitvh script as a pdf document

---

## Assistant

I'll make it a clean, large-print PDF that's easy to practise from.

Your script is ready as a 4-page PDF, `BoxSignal video script.pdf`. It has all 12 scenes with timings. **Purple lines are what to do, and black lines are what to say.** A checklist for before you record is on page 1.

The total is about **6 minutes**, a little longer than I said earlier, because I allowed time for the extra clicks. That's still well under the 10-minute limit.

**⚠️ Please check FileSure's rule before you record.** The brief says reading a script disqualifies you, and I still haven't seen the message that allows it. If it doesn't clearly say so:  
- Use the PDF **only to practise**.  
- **Close it before you record**, so it isn't on your screen and you aren't reading from it.  
- Speak in your own words. Small mistakes are fine.

If you paste their message here, I can help you check what it allows.

**Now:**  
1. Read the PDF aloud once.  
2. Practise once while clicking through the page.  
3. Record it.

Tell me **"video done"** and the length when you finish.

📎 [BoxSignal video script.pdf](#att-10)

---

## Human

is it a drwaback that we used html,css when we have other betteer frontend languages like react etc..?

---

## Assistant

**No, it isn't a drawback here.** FileSure's brief asks for a working page that's online and clear to use. It doesn't ask for React or any other tool.

React isn't a better language than HTML and CSS. It's a JavaScript library, and React pages still become HTML and CSS in the browser.

| | Our choice (HTML, CSS, JavaScript) | React |  
|---|---|---|  
| Best for | One page with a few interactive parts | Big apps with many screens, logins and live data |  
| Setup | None, just open and run | Usually needs installing packages and a build step |  
| Speed | Small and light, with no library to download | Adds a library to download |  
| Code reuse | We split it into files ourselves | Ready-made components make this easier |

**What we gave up:** in React, the page updates itself when data changes. We wrote that code by hand, which is fine for one page but harder as an app grows. Some reviewers may also like to see React skills, especially if the job uses it.

**If they ask "Why not React?"**, these are the points to make in your own words:  
- It's one page, so React would add setup without much benefit.  
- There's nothing to install or build, so it's simple to host and change.  
- The reading, checking and story code is separate from the page, so it could be **reused in React** later. Only the display part would need rewriting.  
- You'd choose React if it grew to logins, many companies or many screens.

Be honest that **Claude suggested this approach** and you understand why it fits. If you haven't used React, say so.

**Don't switch to React today.** It would mean rewriting and retesting the display on submission day, and users would see the same page. Your video is the next step.

---

## Human

is gitub pages hosting enough or de we need vercel,netlify or something like that?

---

## Assistant

**GitHub Pages is enough.** The brief asks for a free host and a link anyone can open, and your page already has both.

| | GitHub Pages | Vercel or Netlify |  
|---|---|---|  
| Cost | Free for a public repository | Free plans available |  
| Good for | Pages made only of files, like yours | Also apps with server code or a build step |  
| Updates | Automatic when you upload to GitHub | Automatic when connected to GitHub |  
| Extra benefit | Code and page are in one place | Preview links and server functions |

Your page does all its work in the visitor's browser. It has no server, database or login, so Vercel or Netlify wouldn't make it noticeably better for visitors.

**If they ask "Why GitHub Pages?"**, the points are:  
- The page is only files, so it doesn't need a server.  
- It's free, and it updates from the same place as the code.  
- You'd move to Vercel or Netlify if it needed server code, such as fetching real filings or saving users' data.

**Don't move it today.** A new host means a new link, another round of testing, and changes to the links in your README and preview.

Your page is ready, so **record the video now**. Tell me **"video done"** when you finish.

---

## Human

should i rename the repo

---

## Assistant

**No, keep `company-story`.** Renaming it changes your live page address, and GitHub Pages **doesn't redirect the old one**, so links you've already saved would stop working.

You'd also have to update the links in the README, the link preview and your PDF, then upload and test again.

The name mismatch is normal. Your page, browser tab and GitHub front page all say **BoxSignal**, which is what reviewers will see.

Your project is ready, so **start recording** when you can, and tell me **"video done"** after.

---

## Human

HOW TO SHOW PHONE SIZE AND A GIVE PROPER CONCLUSION WIH GOOD ENDING HOPES

---

## Assistant

## Showing phone size

1. On the live page, press **F12** (Mac: **Cmd+Option+I**).  
2. Press **Ctrl+Shift+M** (Mac: **Cmd+Shift+M**) to turn on phone view.  
3. In the bar at the top, choose **iPhone SE**, or type **375** as the width.  
4. **Scroll slowly:** the title, the boxes, **Play the story**, then a problem card.  
5. Press **F12** again to return to normal.

**Say while scrolling:**  
> "This is how it looks on a phone. The boxes, buttons and story fit the screen, and there's no sideways scrolling."

Practise this once before recording. A simpler option is to drag the browser window narrow.

## Conclusion (about 30 seconds)

*Return to the top of the page and look at the camera.*

> "To sum up, BoxSignal turns a company's filings into a story you can see. It shows how the company grew, what was wrong in the filings, and what we still don't know.  
>
> The biggest thing I learned is that a number should not be trusted just because it was filed. It should be checked, and any change should be shown openly.  
>
> With more time, I would confirm the missing year and the loan dates with the company, and support more types of filings.  
>
> I enjoyed building this, and I hope to keep learning and building things like this with the FileSure team. Thank you for watching."

Change the "biggest thing I learned" line if something else stood out to you. It will sound most natural if it's really yours.

This replaces scene 12. **Look at the camera and smile** on the last line. You've put real work into this, so good luck!

---

## Human

IN WINDOWS HOW TO SHOW PHONE VIEW

---

## Assistant

## Phone view on Windows (Chrome or Edge)

1. Open your [live page](https://niyabraham.github.io/company-story/filesure/).  
2. Press **F12**. A panel opens. If nothing happens, press **Fn + F12**, or **Ctrl+Shift+I**.  
3. **Click once inside that panel**, then press **Ctrl+Shift+M**. You can also click the small **phone and tablet icon** at the top left of the panel.  
4. At the top of the page area, open the **Dimensions** menu and choose **iPhone SE**. Or choose **Responsive** and type **375** in the width box.  
5. Scroll slowly to show the page.  
6. Press **F12** again to close it.

**If Ctrl+Shift+M opens a profile menu**, you didn't click inside the panel first. Close the menu, click the panel and try again.

**Easier option:** press **Windows key + Down arrow** to shrink the window, then drag its right edge inwards until it's as narrow as it goes.

Try it once before recording, so you don't have to search for buttons on camera.

---

## Human

I RECORDED THE VIDEO

---

## Assistant

**Well done!** That was the hardest part. You're well ahead of time.

## 1. Check the video  
Play it once from start to finish:  
- [ ] Your **voice is clear**  
- [ ] Your **face** and **screen** are both visible  
- [ ] Text is readable  
- [ ] It's **under 10 minutes**  
- [ ] No private messages or passwords show

If these are fine, **keep it**. Small stumbles don't matter.

## 2. Upload it  
1. Go to [Google Drive](https://drive.google.com), click **New → File upload** and choose the video.  
2. When it finishes, right-click it and choose **Share**.  
3. Under **General access**, choose **Anyone with the link**, as **Viewer**.  
4. Click **Copy link**.  
5. Open the link in a **private window** (Ctrl+Shift+N) and check that it plays. Drive may need a few minutes to process it.

## 3. Save the AI chats (after the video is uploaded)  
1. Use your chat export extension to save **this chat** as Markdown (`.md`). Do the same for the **ChatGPT name chat**.  
2. Check each file includes the chat **from beginning to end**. Don't edit them.  
3. On your computer, make a folder called **`ai-chats`** and put both files in it.  
4. Drag the **folder** onto your [GitHub upload page](https://github.com/niyabraham/company-story/upload/main), then click **Commit changes**.  
5. Create a **share link** for each chat and copy them.

Try not to chat further here after exporting, except for a final check.

**How long is your video?** Send me "uploaded" once the chats are on GitHub, and I'll check them.

---

## Human

1. Use your chat export extension to save this chat as Markdown (`.md`). Do the same for the ChatGPT name chat.  
2. Check each file includes the chat from beginning to end. Don't edit them.  
3. On your computer, make a folder called `ai-chats` and put both files in it.  
4. Drag the folder onto your [GitHub upload page](https://github.com/niyabraham/company-story/upload/main), then click Commit changes.  
5. Create a share link for each chat and copy them.  
6. DO IT

---

## Assistant

**I can't do these for you.** The export and share buttons are in your own accounts, and FileSure says **not to ask AI to write out the chat**, so the file has to come from the export tool. Here's the quickest way, about 10 minutes:

**Export**  
1. In **Chrome**, open [claude.ai](https://claude.ai) and open this chat.  
2. Click your export extension and choose **Markdown**. If you don't have one, search the Chrome Web Store for "Claude chat export Markdown".  
3. Open your name chat on [chatgpt.com](https://chatgpt.com) and export it the same way.  
4. Open both files and check that the **first and last messages** are there. This chat is very long, so check carefully.

**Upload**

5. Make a folder called **`ai-chats`** and move both files into it.  
6. Drag the **whole folder** onto your [GitHub upload page](https://github.com/niyabraham/company-story/upload/main), then click **Commit changes**.

**Share links**

7. In each chat, click **Share** (top right), create the link and **Copy** it.  
8. Paste both links into Notepad, and test each in a private window.

A share link lets **anyone who has it read the chat**, and your GitHub repository is public. Check there's nothing private in either chat. If there is, tell me before uploading, and don't edit the file yourself.

**When you've uploaded the folder, reply "uploaded"** and I'll check it's there.

---

## Human

WHERE IS EXPORT EXTENSION?

---

## Assistant

**It's not built into Chrome, so you need to install one first.** I'd try **[LLM Chat Exporter](https://chromewebstore.google.com/detail/llm-chat-exporter/aiienkcfiaklilljllikmckfopepglkd)**, because one tool covers both your Claude and ChatGPT chats and saves Markdown.

**Install it**  
1. Open the link above in **Chrome** and click **Add to Chrome**, then **Add extension**.  
2. Click the **puzzle-piece icon** at the top right of Chrome.  
3. Click the **pin** next to LLM Chat Exporter, so its icon stays visible.

**Use it**

4. Open this chat on [claude.ai](https://claude.ai) in Chrome. If it was already open, **refresh** it.  
5. Click the extension's icon, pick Markdown and press Export.  
6. Do the same on your ChatGPT name chat.  
7. The two `.md` files will usually be in your **Downloads** folder.

Its store page says that exporting is done inside your own browser, with no tracking. I haven't tested it or checked its code, so you can remove it after submitting.

**Then open the file and check that it starts with your first message** about the FileSure application and ends with your latest one. This chat is very long, so if the start is missing, tell me before uploading.

---

## Artifacts

### <a id="artifact-file-28342e65-59bb-48e9-8c93-f952015656d0"></a>second-company.json

```json
{
 "note": "This company and every figure are made up.",
 "company": "Kaveri Snacks Private Limited",
 "filings": [
  {
   "id": "K2001",
   "form": "Incorporation",
   "filed": "2018-04-01",
   "financial_year": null,
   "directors": [
    "Nisha Rao",
    "Imran Sheikh"
   ],
   "capital_inr": 500000
  },
  {
   "id": "K2010",
   "form": "Accounts",
   "filed": "2019-10-24",
   "financial_year": "2018-19",
   "unit": "crores",
   "revenue": 3.2,
   "profit": 0.21
  },
  {
   "id": "K2011",
   "form": "Annual return",
   "filed": "2019-11-26",
   "financial_year": "2018-19",
   "shareholders": 2
  },
  {
   "id": "K2018",
   "form": "Loan registered",
   "filed": "2020-02-14",
   "financial_year": null,
   "lender": "Example Bank",
   "amount_inr": 8000000
  },
  {
   "id": "K2025",
   "form": "Accounts",
   "filed": "2020-12-18",
   "financial_year": "2019-20",
   "unit": "crores",
   "revenue": 3.9,
   "profit": 0.26
  },
  {
   "id": "K2033",
   "form": "Accounts",
   "filed": "2021-10-28",
   "financial_year": "2020-21",
   "unit": "lakhs",
   "revenue": 160,
   "profit": -34
  },
  {
   "id": "K2034",
   "form": "Annual return",
   "filed": "2021-11-25",
   "financial_year": "2020-21",
   "shareholders": 3
  },
  {
   "id": "K2038",
   "form": "Director left",
   "filed": "2022-01-10",
   "financial_year": null,
   "name": "Imran Sheikh"
  },
  {
   "id": "K2038",
   "form": "Director left",
   "filed": "2022-01-10",
   "financial_year": null,
   "name": "Imran Sheikh"
  },
  {
   "id": "K2040",
   "form": "Director joined",
   "filed": "2022-01-10",
   "financial_year": null,
   "name": "Leela Menon"
  },
  {
   "id": "K2047",
   "form": "Accounts",
   "filed": "2022-10-27",
   "financial_year": "2021-22",
   "unit": "lakhs",
   "revenue": 2.1,
   "profit": 0.04
  },
  {
   "id": "K2059",
   "form": "Accounts",
   "filed": "2023-10-25",
   "financial_year": "2022-23",
   "unit": "crores",
   "revenue": 2.6,
   "profit": 0.12
  },
  {
   "id": "K2070",
   "form": "Loan repaid",
   "filed": "2024-06-20",
   "financial_year": null,
   "lender": "Example Bank",
   "amount_inr": 8000000
  },
  {
   "id": "K2088",
   "form": "Accounts",
   "filed": "2025-10-29",
   "financial_year": "2024-25",
   "unit": "crores",
   "revenue": 2.4,
   "profit": 0.15
  }
 ]
}
```

## Attachments

- <a id="att-1"></a>**company-story.zip** _(220.3 KB · application/zip)_
- <a id="att-2"></a>**company-story.zip** _(81.1 KB · application/zip)_
- <a id="att-3"></a>**page-demo.mp4** _(1.7 MB · application/octet-stream)_
- <a id="att-4"></a>**page-demo.mp4** _(3.1 MB · application/octet-stream)_
- <a id="att-5"></a>**company-story.zip** _(86.3 KB · application/zip)_
- <a id="att-6"></a>**rehearsal-video.mp4** _(6.7 MB · application/octet-stream)_
- <a id="att-7"></a>**company-story.zip** _(156.8 KB · application/zip)_
- <a id="att-8"></a>**company-story.zip** _(159.1 KB · application/zip)_
- <a id="att-9"></a>**company-story.zip** _(160.0 KB · application/zip)_
- <a id="att-10"></a>**BoxSignal video script.pdf** _(123.5 KB · application/pdf)_
