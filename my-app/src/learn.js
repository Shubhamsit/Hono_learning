import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { v4 as uuidv4 } from "uuid";
import { stream, streamText, streamSSE } from 'hono/streaming';

let videos = [];
const app = new Hono();

app.get("/", (c) => {
  return c.text("Welcome to the Video API");
});

app.post("/video", async (c) => {
  const { videoName, channelName, duration } = await c.req.json();

  const newVideo = {
    id: uuidv4(),
    videoName,
    channelName,
    duration,
  };

  videos.push(newVideo);
  return c.json(newVideo);
});

// read all (using stream)


app.get("/videos", (c) => {
  return streamText(c,  async (stream) => {

    for (const video of videos) {
      await stream.writeln(`Video ID: ${video.id}, Name: ${video.videoName}, Channel: ${video.channelName}, Duration: ${video.duration}\n`);
    
       await stream.sleep(1000); // Simulate delay
    }

   
  
  })
 
});

serve(
  {
    fetch: app.fetch,
    port: 3000
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
