/**
 * BID WARS image-generation Worker
 * Deploy with Cloudflare Workers. Set OPENAI_API_KEY as a Worker secret.
 * This file keeps the API key server-side; never put it in index.html.
 */
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data, status=200) {
  return new Response(JSON.stringify(data), {
    status, headers: { ...cors, "Content-Type": "application/json" }
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({error:"Use POST."},405);
    if (!env.OPENAI_API_KEY) return json({error:"OPENAI_API_KEY Worker secret is missing."},500);
    try {
      const body = await request.json();
      const prompt = String(body.prompt || "");
      if (!prompt) return json({error:"A prompt is required."},400);

      let apiResponse;
      if (body.action === "generate") {
        apiResponse = await fetch("https://api.openai.com/v1/images/generations", {
          method:"POST",
          headers:{
            "Authorization":"Bearer "+env.OPENAI_API_KEY,
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            model:"gpt-image-1",
            prompt,
            size:"1536x1024",
            quality:"medium",
            output_format:"png"
          })
        });
      } else if (body.action === "edit") {
        if (!body.image) return json({error:"The previous house image is required for an edit."},400);
        const binary = Uint8Array.from(atob(body.image), c => c.charCodeAt(0));
        const form = new FormData();
        form.append("model","gpt-image-1");
        form.append("prompt",prompt);
        form.append("size","1536x1024");
        form.append("quality","medium");
        form.append("output_format","png");
        form.append("image",new Blob([binary],{type:"image/png"}),"house.png");
        apiResponse = await fetch("https://api.openai.com/v1/images/edits", {
          method:"POST",
          headers:{ "Authorization":"Bearer "+env.OPENAI_API_KEY },
          body:form
        });
      } else {
        return json({error:"Unknown action. Use generate or edit."},400);
      }

      const result = await apiResponse.json();
      if (!apiResponse.ok) {
        return json({error:result.error?.message || "OpenAI image generation failed."},apiResponse.status);
      }
      const encoded = result.data?.[0]?.b64_json;
      if (!encoded) return json({error:"The image API returned no image data."},502);
      return json({image:"data:image/png;base64,"+encoded});
    } catch (error) {
      return json({error:error.message || "Unexpected Worker error."},500);
    }
  }
};
