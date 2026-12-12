---
title: "Copilot Studio - Topics"
date: 2024-10-07 17:57:41 +0100
permalink: /2024/10/07/copilot-studio-topics/
category: "Copilot Studio"
tags: ["AI", "Copilot", "Topics"]
excerpt: "Topics are the fundamental components that define how a conversation with Copilot unfolds. Each Topic represents a specific conversation path that, when combined with others, allows for natural and…"
image: "/assets/images/posts/copilot-studio-topics/cover.webp"
image_alt: "Copilot Studio - Topics"
---

**What are Topics?**

Topics are the fundamental components that define how a conversation with Copilot unfolds. Each Topic represents a specific conversation path that, when combined with others, allows for natural and fluid dialogues.

Once we have created our Copilot, we find ourselves on a screen where we can click on “Topics”:

![](/assets/images/posts/copilot-studio-topics/01.webp)

We find ourselves within a screen where we find Custom and System Topics and, of course, the possibility to create them from scratch:

![](/assets/images/posts/copilot-studio-topics/02.webp)

**How to design a Topic?**

As with automations (Power Automate), we must define a trigger for Topics, which will allow us to activate a specific topic.

For example, I decide to design something that responds to queries about the stores of a particular chain and provides addresses. I click on “Add Topics,” decide on a name, and by clicking on the trigger, I enter the activation phrases.

![](/assets/images/posts/copilot-studio-topics/03.webp)

By clicking on the “+” subsequently, a series of options will appear that we can choose from to continue the “conversation” with the user:

![](/assets/images/posts/copilot-studio-topics/04.webp)

By clicking on “Send a message,” a new action appears. We can decide whether to insert simple text, images, videos, cards, and much more.

![](/assets/images/posts/copilot-studio-topics/05.webp)

Following this method, we can obviously go further, for example, by asking the user (through the “Ask a question” action) if they would like to receive information about the stores and inserting a simple condition to the question:

“Do you want to have some information about our stores?”

To the “Yes” response, we will ask the user to choose the city of the store for which they want information.

![](/assets/images/posts/copilot-studio-topics/06.webp)

*A very important note is related to the “Ask a question” action.*

In fact, when an “Ask a question” is selected and designed with the respective answers (in my case, Multiple choice options), Copilot auto-generates as many conditions as there are options given to the user.

In my case, 4 cities = 4 conditions + 1 condition that handles “All other conditions.”

![](/assets/images/posts/copilot-studio-topics/07.webp)

This allows the developer not to have to think and design the entire “condition” node but to save time necessary for what comes next.

Considerations

💠 It is essential to consider the advantage of covering most of the users’ requests and needs.

💠 Creating assistants that can transform our way of working is an unmissable innovative opportunity.

![](/assets/images/posts/copilot-studio-topics/08.webp)

💣Boom! 🔥Done!
