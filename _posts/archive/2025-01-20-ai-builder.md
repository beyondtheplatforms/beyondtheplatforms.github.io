---
title: "AI Builder"
date: 2025-01-20 13:00:00 +0100
permalink: /2025/01/20/ai-builder/
category: "Automation"
tags: ["AI", "Power Apps", "Power Automate", "Power Platform"]
excerpt: "Have you ever thought about extracting information from invoices, receipts, or classifying customer feedback? Or even recognizing objects from an image?"
image: "/assets/images/posts/ai-builder/cover.webp"
image_alt: "AI Builder"
---

Have you ever thought about extracting information from invoices, receipts, or classifying customer feedback? Or even recognizing objects from an image?

Within the Power Platform, there are ready-to-use templates that can be customized.

AI Model

Both in Automate and Apps, we have the AI Hub. A place where we can find ready-to-use Prompts and AI Models. I click on AI Models.

![](/assets/images/posts/ai-builder/01.webp)

For this case, I decide to use a "Text recognition" type that extracts text from documents and images (similar to OCR).

![](/assets/images/posts/ai-builder/02.webp)

When opened, we can see on the left that some documents have already been pre-loaded, to be used as examples.

In the center, the image being processed.

On the right, the extracted information.

![](/assets/images/posts/ai-builder/03.webp)

By clicking on "Upload new," I can upload a personal document and understand how the model extracts the information.

**I previously created a PDF file of a rental contract.*

The model recognizes dozens of different languages and accepts the following formats:

JPG

PNG

BMP

PDF

Uploading my file, here is the result.

![](/assets/images/posts/ai-builder/04.webp)

At this point, understanding how the model works, I can try to integrate it into a workflow or an app.

I just need to select "Use prebuilt model" at the bottom right.

For convenience, I go to Power Apps. I just click "Use in an app" and I'm redirected to a new application with the component ready to use.

![](/assets/images/posts/ai-builder/05.webp)

And now?

Now I have all the data available to extract.

For example, I create a simple "Label" to display them.

I select the "Label" component and in the "formula bar," I enter "TextRecognizer1.FullText"

![](/assets/images/posts/ai-builder/06.webp)

Or I insert a "Data Table." In the "formula bar," I enter "TextRecognizer1.Results.Text"

![](/assets/images/posts/ai-builder/07.webp)

Finally, on the properties, I add the text field

![](/assets/images/posts/ai-builder/08.webp)

From my experience, we are always looking for features that can make our work easier. Sometimes small solutions like these can bring a significantly higher level of innovation compared to what we have at hand.

Imagine a device that reads business cards, collects, and saves the information.

Or maybe an application that can help people in terms of accessibility.

What would you use it for?

Boom Done 💣

Follow me:

[LinkedIn](https://www.linkedin.com/in/paoloasnaghi/)

[YouTube](https://www.youtube.com/@BeyondThePlatforms)
