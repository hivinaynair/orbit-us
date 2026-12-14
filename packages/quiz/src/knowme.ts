/**
 * "How well do you know me" prompts for the shared question card. Written by OrbitUs (not taken
 * from any copyrighted card deck). Partner answers first, then the other guesses; reveal when both
 * answer. Inspired by the idea of knowing each other's inner world (self-disclosure research), not
 * scored.
 */
export type KnowMeTopic = "everyday" | "past" | "dreams" | "care" | "fun";

export interface KnowMeQuestion {
  id: string;
  topic: KnowMeTopic;
  en: string;
  hi: string;
}

const q = (id: string, topic: KnowMeTopic, en: string, hi: string): KnowMeQuestion => ({
  id,
  topic,
  en,
  hi,
});

export const KNOW_ME: readonly KnowMeQuestion[] = [
  q(
    "km01",
    "everyday",
    "What is my go-to comfort food after a long day?",
    "लंबे दिन के बाद मेरा पसंदीदा खाना क्या है?",
  ),
  q(
    "km02",
    "everyday",
    "Which part of my week do I look forward to most?",
    "हफ़्ते का कौन सा हिस्सा मुझे सबसे ज़्यादा पसंद है?",
  ),
  q(
    "km03",
    "everyday",
    "What small thing annoys me more than it should?",
    "कौन सी छोटी बात मुझे ज़रूरत से ज़्यादा परेशान करती है?",
  ),
  q("km04", "everyday", "How do I like my chai or coffee?", "मुझे चाय या कॉफ़ी कैसी पसंद है?"),
  q(
    "km05",
    "everyday",
    "What is worrying me most this week?",
    "इस हफ़्ते मुझे सबसे ज़्यादा किस बात की चिंता है?",
  ),
  q("km06", "past", "Who was my closest friend at school?", "स्कूल में मेरा सबसे करीबी दोस्त कौन था?"),
  q(
    "km07",
    "past",
    "What is a childhood memory I still smile about?",
    "बचपन की कौन सी याद मुझे आज भी मुस्कुरा देती है?",
  ),
  q(
    "km08",
    "past",
    "Which teacher or elder shaped me the most?",
    "किस शिक्षक या बड़े ने मुझे सबसे ज़्यादा प्रभावित किया?",
  ),
  q(
    "km09",
    "past",
    "What was the first film I remember loving?",
    "मुझे याद आने वाली पहली पसंदीदा फ़िल्म कौन सी थी?",
  ),
  q(
    "km10",
    "dreams",
    "Where would I go if I could travel anywhere next month?",
    "अगले महीने कहीं भी जा सकूँ तो मैं कहाँ जाऊँगा/जाऊँगी?",
  ),
  q("km11", "dreams", "What skill would I love to learn?", "मैं कौन सा हुनर सीखना चाहूँगा/चाहूँगी?"),
  q(
    "km12",
    "dreams",
    "What does a perfect lazy Sunday look like for me?",
    "मेरे लिए एक आरामदायक रविवार कैसा होता है?",
  ),
  q(
    "km13",
    "dreams",
    "What is one goal I want to reach this year?",
    "इस साल मैं कौन सा लक्ष्य पाना चाहता/चाहती हूँ?",
  ),
  q(
    "km14",
    "care",
    "What helps me most when I am upset: talking, space, or a hug?",
    "परेशान होने पर मुझे क्या सबसे ज़्यादा मदद करता है: बात करना, थोड़ा समय, या गले लगना?",
  ),
  q(
    "km15",
    "care",
    "What is something you do that makes me feel loved?",
    "तुम्हारी कौन सी बात मुझे प्यार महसूस कराती है?",
  ),
  q(
    "km16",
    "care",
    "How do I like to be cared for when I am ill?",
    "बीमार होने पर मुझे कैसी देखभाल पसंद है?",
  ),
  q(
    "km17",
    "care",
    "What compliment means the most to me?",
    "कौन सी तारीफ़ मेरे लिए सबसे ज़्यादा मायने रखती है?",
  ),
  q("km18", "fun", "Which song do I always sing along to?", "कौन सा गाना मैं हमेशा साथ गाता/गाती हूँ?"),
  q("km19", "fun", "What would I order at a street food stall?", "ठेले पर मैं क्या खाना मँगाऊँगा/मँगाऊँगी?"),
  q(
    "km20",
    "fun",
    "Which festival do I enjoy most, and why?",
    "मुझे कौन सा त्योहार सबसे ज़्यादा पसंद है, और क्यों?",
  ),
  q(
    "km21",
    "fun",
    "What is my favourite way to celebrate good news?",
    "अच्छी ख़बर पर जश्न मनाने का मेरा पसंदीदा तरीका क्या है?",
  ),
  q(
    "km22",
    "dreams",
    "What kind of home do I picture us in ten years from now?",
    "दस साल बाद मैं हमारे घर को कैसा देखता/देखती हूँ?",
  ),
  q(
    "km23",
    "past",
    "What was the hardest year of my life so far?",
    "अब तक मेरी ज़िंदगी का सबसे मुश्किल साल कौन सा था?",
  ),
  q(
    "km24",
    "care",
    "What do I need to hear after a bad day at work?",
    "काम पर बुरे दिन के बाद मुझे क्या सुनना अच्छा लगता है?",
  ),
];
