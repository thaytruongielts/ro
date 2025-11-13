import type { Question } from '../types';

export const quizData: Question[] = [
  {
    id: 1,
    questionText: "Rearrange the sentences to make a meaningful conversation.",
    sentences: [
      { id: 'a', text: "Nam: Hi, Jessica! I'm so excited as I've never met a talking robot before. Let's have a photo taken together!" },
      { id: 'b', text: "Teacher: Hello, class. Please meet Jessica. She's a human-like robot and will be your guide today." },
      { id: 'c', text: "Jessica: Good morning, everybody. Welcome to the New Tech Centre." }
    ],
    options: [
      { id: 'A', text: 'a-b-c' },
      { id: 'B', text: 'b-a-c' },
      { id: 'C', text: 'c-a-b' },
      { id: 'D', text: 'b-c-a' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 2,
    questionText: "Rearrange the sentences to make a meaningful conversation.",
    sentences: [
      { id: 'a', text: "Alex: That makes sense, but I don't think AI is suitable for basic tasks." },
      { id: 'b', text: "Nick: Definitely. A doctor's job is such a tedious one that AI will likely take over." },
      { id: 'c', text: "Nick: You're right. Basic jobs may be perfect for AI, but humans may not want to relinquish control of more boring tasks." },
      { id: 'd', text: "Alex: Do you think AI will affect the role of doctors?" }
    ],
    options: [
      { id: 'A', text: 'd-c-a-b' },
      { id: 'B', text: 'd-b-a-c' },
      { id: 'C', text: 'd-b-c-a' },
      { id: 'D', text: 'd-a-c-b' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 3,
    questionText: "Rearrange the sentences to make a meaningful letter.",
    preText: "Dear Emily,",
    postText: "Take care,\nSarah",
    sentences: [
      { id: 'a', text: "I hope you're doing well! I just got back from an amazing trip to Italy and had to tell you about it." },
      { id: 'b', text: "If you ever get the chance to visit Italy, you should go! I'd love for us to travel together someday." },
      { id: 'c', text: "I loved the food, especially the pizza in Naples!" },
      { id: 'd', text: "It was the perfect getaway and a much-needed break from routine." },
      { id: 'e', text: "The locals were so welcoming, and learning a few Italian phrases helped." },
      { id: 'f', text: "The views from the Amalfi Coast were breathtaking, and I explored beautiful cities like Venice and Rome." }
    ],
    options: [
      { id: 'A', text: 'a-f-e-d-c-b' },
      { id: 'B', text: 'a-e-d-c-b-f' },
      { id: 'C', text: 'a-f-c-d-e-b' },
      { id: 'D', text: 'a-f-c-e-d-b' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 4,
    questionText: "Rearrange the sentences to make a meaningful paragraph.",
    sentences: [
      { id: 'a', text: "Additionally, choosing eco-friendly products and supporting renewable energy sources, such as solar or wind power, contributes to a greener planet." },
      { id: 'b', text: "Planting trees helps reduce carbon dioxide levels and improves air quality." },
      { id: 'c', text: "Simple actions like reducing plastic use, recycling, and conserving water can make a significant difference." },
      { id: 'd', text: "It's important for individuals, businesses, and governments to work together to preserve natural resources, reduce pollution, and combat climate change for future generations." },
      { id: 'e', text: "Protecting the environment is crucial for ensuring a healthy and sustainable future." }
    ],
    options: [
      { id: 'A', text: 'e-c-b-a-d' },
      { id: 'B', text: 'e-a-c-d-b' },
      { id: 'C', text: 'e-c-a-b-d' },
      { id: 'D', text: 'd-e-a-c-b' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 5,
    questionText: "Rearrange the sentences to make a meaningful paragraph.",
    sentences: [
      { id: 'a', text: "As AI continues to advance, it holds the potential to revolutionize fields such as healthcare, education, and business, though ethical considerations about job displacement and privacy are increasingly important." },
      { id: 'b', text: "Initially focused on basic problem-solving and calculations, AI now powers complex systems, from virtual assistants like Siri and Alexa to self-driving cars and advanced medical diagnostics." },
      { id: 'c', text: "Artificial Intelligence (AI) has rapidly evolved, transforming industries and everyday life." },
      { id: 'd', text: "Machine learning and deep learning technologies enable AI to analyze vast amounts of data, improving its decision-making abilities." }
    ],
    options: [
      { id: 'A', text: 'c-b-d-a' },
      { id: 'B', text: 'c-d-a-b' },
      { id: 'C', text: 'b-c-a-d' },
      { id: 'D', text: 'c-a-d-b' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 6,
    questionText: "Rearrange the sentences to make a meaningful paragraph.",
    sentences: [
      { id: 'a', text: "Firstly, festivals are a great way to understand a nation's culture." },
      { id: 'b', text: "Nowadays, more and more young people celebrate Western festivals in Viet Nam." },
      { id: 'c', text: "Taking part in celebrations can help young people learn more about other people's traditions and customs." },
      { id: 'd', text: "They give an opportunity for young people to relax and spend enjoyable time with their friends and family." },
      { id: 'e', text: "In conclusion, they can have fun, broaden their cultural knowledge and enjoy their school life more." },
      { id: 'f', text: "Secondly, festivals are special events that help bring fun, happiness and joy to young people's lives." }
    ],
    options: [
      { id: 'A', text: 'b-a-c-d-f-e' },
      { id: 'B', text: 'b-a-f-c-d-e' },
      { id: 'C', text: 'c-a-d-e-a-f' },
      { id: 'D', text: 'c-e-b-d-f-a' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 7,
    questionText: "Rearrange the sentences to make a meaningful conversation.",
    sentences: [
        { id: 'a', text: "Phong: I've taken up photography as a hobby!" },
        { id: 'b', text: "Phong: Hi, Rachel! Long time no see. You look fantastic!" },
        { id: 'c', text: "Rachel: Hi, Phong! Thanks! I've been focused on my career development. What's new?" }
    ],
    options: [
        { id: 'A', text: 'a-b-c' },
        { id: 'B', text: 'b-c-a' },
        { id: 'C', text: 'a-c-b' },
        { id: 'D', text: 'c-a-b' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 8,
    questionText: "Rearrange the sentences to make a meaningful conversation.",
    sentences: [
        { id: 'a', text: "Mia: They can be expensive. I might just try to recycle more." },
        { id: 'b', text: "Ethan: They minimize waste, and are often more durable." },
        { id: 'c', text: "Mia: What's your plan for reducing plastic waste?" },
        { id: 'd', text: "Mia: Why reusable containers?" },
        { id: 'e', text: "Ethan: I'm going to use reusable containers." }
    ],
    options: [
        { id: 'A', text: 'c-e-d-b-a' },
        { id: 'B', text: 'd-b-a-e-c' },
        { id: 'C', text: 'c-e-d-b-a' },
        { id: 'D', text: 'c-b-a-e-d' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 9,
    questionText: "Rearrange the sentences to make a meaningful paragraph.",
    sentences: [
        { id: 'a', text: "For these reasons, we should encourage everyone to have a greener lifestyle." },
        { id: 'b', text: "In addition, it can significantly decrease household waste, preventing it from ending up in landfills." },
        { id: 'c', text: "Lastly, it contributes to a cleaner environment in the long run." },
        { id: 'd', text: "Living green is important for several reasons." },
        { id: 'e', text: "To begin with, it helps reduce our carbon footprint, lowering the total amount of greenhouse gases emitted into the atmosphere." }
    ],
    options: [
        { id: 'A', text: 'd-e-b-c-a' },
        { id: 'B', text: 'a-b-e-c-d' },
        { id: 'C', text: 'a-e-b-c-d' },
        { id: 'D', text: 'd-b-e-c-a' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 10,
    questionText: "Rearrange the sentences to make a meaningful letter.",
    preText: "Hi Ava,",
    postText: "Write back soon!\nMia",
    sentences: [
      { id: 'a', text: "I really enjoyed watching those videos." },
      { id: 'b', text: "Thanks so much for the cooking videos you sent me last week." },
      { id: 'c', text: "I can't wait to try new dishes, but I need to stick to my current plan for now." },
      { id: 'd', text: "Thanks also for the tip about the healthy eating blog - it's way better than what I was following." },
      { id: 'e', text: "It's so exciting to learn new recipes, but I'm quite busy these days, so I'm focusing on meal prepping for now." }
    ],
    options: [
      { id: 'A', text: 'a-c-d-b-e' },
      { id: 'B', text: 'b-e-a-d-c' },
      { id: 'C', text: 'a-d-b-c-e' },
      { id: 'D', text: 'd-b-a-c-e' }
    ],
    correctAnswerId: 'B'
  }
];
