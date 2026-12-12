---
layout: page
title: Blog
eyebrow: Blog
subtitle: "Articles, guides and reflections on AI, Copilot Studio, Microsoft Fabric, Power Platform, automation and agents."
redirect_from:
  - /page-blog-posts/
  - /page/2/
  - /page/3/
  - /page/4/
  - /page/5/
  - /page/6/
  - /page/7/
  - /page/8/
  - /page/9/
  - /page/10/
  - /page/11/
  - /page/12/
  - /page/13/
  - /page/14/
  - /page/15/
  - /page/16/
  - /page/17/
  - /page/18/
  - /page/19/
  - /page/20/
  - /category/agent/
  - /category/ai/
  - /category/azure/
  - /category/connectors/
  - /category/copilot-studio/
  - /category/copilot/
  - /category/data/
  - /category/dataactivator/
  - /category/dataverse/
  - /category/excel/
  - /category/fabric/
  - /category/function/
  - /category/gateway/
  - /category/mcp/
  - /category/news/
  - /category/powerapps/
  - /category/powerautomate/
  - /category/powerbi/
  - /category/powerfx/
  - /category/powerplatform/
  - /category/prompt/
  - /category/security/
  - /category/skills/
  - /category/uncategorized/
  - /category/youtube/
  - /tag/adaptivecard/
  - /tag/agent/
  - /tag/agentevaluation/
  - /tag/agents/
  - /tag/ai/
  - /tag/anthropic/
  - /tag/appbuilder/
  - /tag/artificial-intelligence/
  - /tag/authentication/
  - /tag/beyondtheplatforms/
  - /tag/bi/
  - /tag/build/
  - /tag/business-intelligence/
  - /tag/business/
  - /tag/chatgpt/
  - /tag/cloudia-brain/
  - /tag/computer-use/
  - /tag/context/
  - /tag/copilot/
  - /tag/copilotnotebook/
  - /tag/copilotstudio/
  - /tag/costs/
  - /tag/cowork/
  - /tag/data/
  - /tag/dataanalysis/
  - /tag/dataverse/
  - /tag/datedifference/
  - /tag/digital-marketing/
  - /tag/fabric/
  - /tag/fabriciq/
  - /tag/footer/
  - /tag/foundryiq/
  - /tag/functions/
  - /tag/futureofwork/
  - /tag/gpt/
  - /tag/harness/
  - /tag/header/
  - /tag/hr/
  - /tag/human-in-the-loop/
  - /tag/identity/
  - /tag/innovation/
  - /tag/instructions/
  - /tag/iq/
  - /tag/json/
  - /tag/knowledge/
  - /tag/lakehouse/
  - /tag/llm/
  - /tag/m365/
  - /tag/marketing-tool/
  - /tag/marketing/
  - /tag/mcp/
  - /tag/microsoft-365/
  - /tag/microsoft-build/
  - /tag/microsoft-fabric/
  - /tag/microsoft/
  - /tag/microsoft365/
  - /tag/modelcontextprotocol/
  - /tag/openai/
  - /tag/pipelines/
  - /tag/plans/
  - /tag/power-apps/
  - /tag/power-automate/
  - /tag/power-bi/
  - /tag/power-platform/
  - /tag/powerapps/
  - /tag/powerbi/
  - /tag/powerfx/
  - /tag/powerplatform/
  - /tag/prompt/
  - /tag/pub-assembler/
  - /tag/pub-bute/
  - /tag/pub-twentytwentyfour/
  - /tag/quantum-computing/
  - /tag/realtime/
  - /tag/sap/
  - /tag/setfocus/
  - /tag/sharepoint/
  - /tag/shortcuts/
  - /tag/skill/
  - /tag/smm/
  - /tag/social-media/
  - /tag/solution/
  - /tag/sql/
  - /tag/storage/
  - /tag/storytelling/
  - /tag/teams/
  - /tag/technews/
  - /tag/technology/
  - /tag/topics/
  - /tag/travel/
  - /tag/vibecoding/
  - /tag/workiq/
  - /tag/zefiro/
---
<section class="section section--tight">
  <div class="wrap">
    <div class="blog-tools">
      <form class="blog-search" role="search" aria-label="Blog" hidden>
        <label class="search" for="blog-search-input">
          {% include icon.html name="search" %}
          <span class="sr-only">Search articles</span>
          <input id="blog-search-input" type="search" placeholder="Search articles…" aria-controls="blog-posts" autocomplete="off">
        </label>
        <p class="blog-search-status" role="status" aria-live="polite" aria-atomic="true"></p>
      </form>
      <div class="chips" data-tag-filter hidden>
        <button class="chip chip--on" type="button" data-tag="">All</button>
        {% for tag in site.data.topics %}<button class="chip" type="button" data-tag="{{ tag | escape }}">{{ tag }}</button>{% endfor %}
      </div>
    </div>
    <p id="blog-search-empty" class="empty" hidden>No articles found.</p>
    <div id="blog-posts" class="grid grid-3">
      {% for post in site.posts %}
        {% include post-card.html post=post search=true %}
      {% endfor %}
    </div>
    <div class="more" hidden><button class="btn btn--ghost" type="button" data-more>Show more articles</button></div>
  </div>
</section>
