# SWAB-Assistant (Self-Hosted WhatsApp Bot)

A simple WhatsApp bot that uses the **OpenRouter API** to answer messages in a specific group chat. It keeps track of the last few messages so the conversation feels natural.

---

## Tech Stack
*   **Node.js**: The environment that runs the code.
*   **whatsapp-web.js**: Connects the code to WhatsApp.
*   **OpenRouter**: The service that provides the AI.
*   **dotenv**: Keeps your API keys safe in a separate file.

---

## Features
*   **Specific Replies**: Only replies in the specific group / chat you choose.
*   **Memory**: Remembers the last few messages so it doesn't get confused.
*   **!clear Command**: Type `!clear` in the chat to wipe the bot's memory and start over.
*   **Persistent Login**: Uses local authentication so you do not have to re-link your account constantly.

---

## Setup & Running

### 1. Configure API Keys
Create a file named `.env` in the main folder and paste this:
```env
OPENROUTER_KEY=your_api_key_here
TARGET_GROUP_ID=your_group_id_here@g.us
```
## 2. Install Dependencies
Run this command in your terminal to install the necessary tools:
```
npm install whatsapp-web.js qrcode-terminal openai dotenv
```
## 3. Run the Bot
Start the bot by running:
```
node bot.js
```
## Automation
The project includes a start_bot.bat file for Windows users to automate the launch process

**Auto-Run on Boot:**
   * Press `Win + R` and type "`shell:startup`".
   * Place a shortcut of start_bot.bat into the folder that appears.
   * The bot will now start automatically whenever you log into Windows.
## Disclaimer
For educational purposes only. Use responsibly and follow WhatsApp's terms of service.











