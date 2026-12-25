"""Erzeugt die englischen Hörtexte (public/media/eng-*.mp3) mit den Computerstimmen von Kokoro-82M.

Aufruf:  KOKORO_DIR=/pfad/zu/kokoro-en-v0_19 python3 scripts/audio.py [name …]
KOKORO_DIR enthält model.onnx, voices.bin und tokens.txt (sherpa-onnx-Paket „kokoro-en-v0_19“).
Benötigt: numpy, onnxruntime, soundfile, phonemizer-fork, espeakng-loader und ffmpeg.
Alle Texte sind selbst geschrieben. Die Transkripte in den Lektionen müssen damit übereinstimmen.
"""
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

RATE = 24000
VOICES = ['af', 'af_bella', 'af_nicole', 'af_sarah', 'af_sky', 'am_adam', 'am_michael', 'bf_emma', 'bf_isabella', 'bm_george', 'bm_lewis']
GAP_CHUNK, GAP_TURN, GAP_LONG = 0.28, 0.5, 1.1  # Sekunden

# name: (Tempo, {Sprecher: Stimme}, Text). Je Zeile „Sprecher: Text“, eine Leerzeile macht eine längere Pause.
TEXTS = {
    'eng-gap-year': (0.9, {'Hannah': 'bf_emma', 'Tom': 'bm_george'}, """
Hannah: Good morning, and welcome back to Campus Radio. I'm Hannah, and today we are talking about gap years. With me in the studio is Tom Barker, who has just come back from New Zealand. Welcome, Tom.
Tom: Thanks for having me, Hannah.
Hannah: Tom, you finished school a year ago. Why didn't you go straight to university?
Tom: Well, to be honest, I had already been offered a place to study engineering. But after thirteen years of school I was simply tired of sitting in classrooms. I wanted to find out what I could do on my own.
Hannah: And what did your parents say?
Tom: My dad was worried that I would never go back to studying. My mum, on the other hand, thought it was a great idea. She only insisted that I paid for the trip myself.
Hannah: And did you manage that?
Tom: Yes. I worked in a supermarket for five months before I left. That covered the flight and my insurance. Once I was there, I picked fruit on farms, sometimes for money, and sometimes just for a bed and three meals a day.
Hannah: That sounds like hard work.
Tom: It was. The first two weeks were awful. My back hurt, it rained almost every day, and I missed my friends. I nearly booked a flight home. What kept me going was the other people there. We cooked together every evening, and nobody cared where you came from.
Hannah: What is the most important thing you have learned?
Tom: People always expect me to say independence. But actually, I think it's patience. When you have been waiting three hours for a bus that never comes, getting angry doesn't help.
Hannah: And what happens now?
Tom: I'm starting university in September. Not engineering, though. I've switched to agriculture, because I became really interested in how food is grown.
Hannah: So your father needn't have worried. One last question. What advice would you give our listeners?
Tom: Don't go just because everybody else is going. And save more money than you think you need. Things always go wrong, and they usually go wrong on a Sunday, when every shop is closed.
Hannah: Tom Barker, thank you very much. After the news, we will be talking to a student who decided to stay at home and volunteer instead.
"""),
    'eng-four-jobs': (0.92, {'Narrator': 'bm_george', 'Speaker 1': 'af_bella', 'Speaker 2': 'bm_lewis', 'Speaker 3': 'bf_isabella', 'Speaker 4': 'am_michael'}, """
Narrator: You will hear four young people talking about their jobs. Speaker one.
Speaker 1: I work at an ice cream place on the beach, Friday evenings and all day Saturday. Everybody thinks I took the job for the money, and sure, the tips are nice. But honestly, I was a really shy kid. I couldn't even order a pizza on the phone. Now I talk to about two hundred strangers a day. Last week a customer yelled at me because we were out of chocolate, and I just smiled and offered him vanilla. A year ago, I would have cried.

Narrator: This is speaker two.
Speaker 2: I used to deliver newspapers before school. I got up at half past five, six days a week, and to be fair, I was quite proud of it. The trouble was, I kept falling asleep in maths. My marks went down, my teacher rang my mum, and that was that. I gave it up at Easter. I do miss having my own money, but I don't miss the rain, and I've just passed all my exams.

Narrator: This is speaker three.
Speaker 3: I'm not paid at all, actually. Every Wednesday afternoon I help at an animal shelter just outside Bristol. I mostly clean cages, so it's not all about cuddling puppies. I started because I wanted to be a vet. Funnily enough, I've realised that I can't stand the sight of blood. That was a bit of a shock, but I'm glad I found out now, and not after three years at university.

Narrator: This is speaker four.
Speaker 4: My uncle runs a small garage, and I help him out during vacation. He's family, so you'd think he'd go easy on me. No way. If I'm five minutes late, he takes it out of my pay. At first I thought that was totally unfair. But last month I saw him stay until midnight to finish a car, because he had promised it to a customer. That's when I got it. He never asks me to do anything that he wouldn't do himself.
"""),
    'eng-welcome-boston': (0.86, {'Carol': 'af_sarah', 'Student': 'am_adam'}, """
Carol: Good afternoon, everybody, and welcome to Boston. My name is Carol Jennings, and I'm the coordinator of your exchange program. I know you've had a long flight, so I'll try to keep this short. Please grab a pen, because there are a few things you really need to write down.
Carol: First, your host families. They will pick you up right here at the school at a quarter past five. Please don't leave with anybody before I have checked your name on my list.
Carol: Second, school. Classes start tomorrow at seven fifty in the morning. Yes, I can see your faces. That is early, but the good news is that you'll be done by two thirty. On your first day, don't go to your classroom. Come to the library on the second floor instead. And remember, in the United States the first floor is the ground floor, so you only have to walk up one flight of stairs.
Carol: Third, getting around. Every one of you will get a bus pass. It's valid on all buses and subway lines, but not on the ferries. If you lose it, a new one costs fifteen dollars, so take good care of it.
Carol: Now, the trip everybody always asks about. On Saturday the nineteenth, we're going whale watching. We leave from the harbor at nine o'clock sharp. Even if it's warm in the city, it gets very cold out on the water, so bring a jacket. And if you know that you get seasick, talk to me before the trip, not during it.
Carol: Finally, two rules. Rule number one. No one goes into the city alone after eight in the evening. Go in groups of at least three. Rule number two. If you have a problem, any problem, call me. It doesn't matter whether you're homesick, or sick, or just lost. My cell phone number is on the yellow card in your folder.
Carol: That's it from me. Does anybody have a question?
Student: Yes. What if we don't like the food in our host family?
Carol: Good question. Be polite, try everything once, and be honest. Say, "It's not really my thing," rather than, "I don't like it." And by the way, there are cookies and lemonade in the hallway. Help yourselves. I'm sure you'll like those.
"""),
    'eng-phone-ban': (1.0, {'Marcus': 'am_adam', 'Daniel': 'bm_george', 'Zoe': 'af_bella'}, """
Marcus: Hey everyone, you're listening to Loud and Clear, the podcast where people disagree politely, or at least we try. I'm Marcus, and today's question is this. Should phones be banned in schools? On the line from Chicago is high school senior Zoe Miller, and from Leeds in England, Daniel Price, who teaches history. Daniel, your school banned phones last year. How's it going?
Daniel: Rather well, actually. I'll be honest with you, I was against it at first. I thought we'd spend all day playing police officers. But after about a month, something odd happened. The playground got loud again. People were talking, arguing, playing football. I'd forgotten what that sounded like.
Zoe: Okay, but can I jump in here? That's nice, but you're basically saying that students can't control themselves. I turn eighteen next month. I'll be able to vote, but I can't be trusted with my phone at lunch?
Daniel: That's a fair point. But some of my pupils are eleven. The rule isn't made for the most sensible person in the building.
Zoe: Then make different rules for different ages. That's what we did. At my school, the two younger grades hand in their phones in the morning, and the two older grades don't.
Marcus: And does that work?
Zoe: Mostly. I mean, the younger kids complain that it's unfair, obviously. But they also know that they'll get there one day. It's kind of a reward.
Daniel: I quite like that, I must say. What I'd worry about is cheating in class.
Zoe: Come on, people cheated long before there were phones. If a test only asks for things you can look up in ten seconds, maybe the problem is the test.
Marcus: Ouch. What do you say to that, Daniel?
Daniel: Well, I can't really argue with that. Though I would add that you need to know quite a lot before you can tell whether what you've looked up is rubbish.
Zoe: Sure, and who's going to teach us that if the phones are locked in a box? That's my whole point. We don't need less technology at school. We need somebody to show us how to use it.
Marcus: So is there anything you two agree on?
Daniel: I think we both agree that simply ignoring the problem is the worst solution.
Zoe: Yeah, I'd sign that. And I think adults should put their phones away as well. My dad checks his emails at dinner.
Daniel: Guilty. My daughter says exactly the same about me.
Marcus: On that note, I'm going to switch mine off. Thanks to both of you, and thank you all for listening.
"""),
    'eng-repair-cafe': (0.94, {'Nina': 'bf_isabella', 'Owen': 'bm_lewis'}, """
Nina: Hello and welcome to Local Heroes. This is Nina Clarke. Every first Saturday of the month, something unusual happens in the old fire station in Northfield. People queue up with broken toasters, torn jackets and silent radios, and most of them go home happy. With me is seventeen-year-old Owen Hughes, who helped to set up the Northfield Repair Café. Owen, how did it all begin?
Owen: With a hairdryer, believe it or not. My sister's hairdryer stopped working, and she was going to throw it away. I opened it up, found a loose wire, and fixed it in ten minutes. My neighbour heard about it and brought me her lamp. Then her friends started coming. After a while my mum said, "Either this stops, or you find yourself another room."
Nina: So how did you get the fire station?
Owen: It had been empty for years. I wrote an email to the town council, and I honestly didn't expect an answer. But two weeks later they gave us the keys. We don't pay any rent, but we do have to keep the building clean and pay for the electricity ourselves.
Nina: And who does the repairs?
Owen: There are fourteen of us now. Most of the others are retired, so I'm the youngest by about forty years. There's a former tailor, two electricians, and a woman who used to build violins. People think that I teach them about computers, but really it's the other way round. They teach me everything.
Nina: Can you repair everything that people bring in?
Owen: No, not at all. We manage to repair about two out of three things. Modern phones are the worst, because many of them are glued together. But here's the thing. The owners have to sit down next to us and help. We don't want people to drop something off and come back later. We want them to learn how it works.
Nina: What does a repair cost?
Owen: Nothing. There's a box at the door, and people give what they like. Last year we collected just over nine hundred pounds, and we spent most of it on tools.
Nina: Has the café changed your own plans?
Owen: Definitely. I'd always thought I would study languages. Now I'm going to start training as an electrician in the autumn. My teachers were a little surprised, to say the least.
Nina: And what's next for the café?
Owen: We'd like to visit primary schools with a van full of tools. Children take things apart anyway, so we might as well show them how to put them back together. What we really need, though, isn't money. It's people who can sew. We've got thirty jackets waiting, and only one tailor.
Nina: So if you can use a needle and thread, you know where to go on Saturday. Owen, thanks for coming in.
"""),
    'eng-green-book': (0.93, {'James': 'am_michael', 'Laura': 'af_sarah'}, """
James: Hi, this is James with History in Five Minutes, the podcast made by students for students. Today's story is about a small green book. I'm at a museum in Detroit, and Laura Bennett, who works here as a guide, is showing me a copy. Laura, it looks like an ordinary travel guide.
Laura: That's exactly what it was, James. But it was a guide that nobody should ever have needed. In the nineteen thirties, many American hotels, restaurants, and gas stations refused to serve Black customers. And that wasn't only true in the South. If you were Black, and you were driving across the country, you never knew where you could eat, sleep, or even use a restroom.
James: So what did people do?
Laura: They packed their own food, they brought blankets, and often they slept in the car. Some towns were truly dangerous after dark. Then a man named Victor Green had an idea. He was a mail carrier who lived in Harlem, in New York City. In nineteen thirty-six, he published a thin booklet with a list of places where Black travelers were welcome. The first edition only covered the New York area.
James: How did he find all those places?
Laura: He asked other people for help. Mail carriers in other cities sent him addresses, and later his readers did, too. Not all of the places were hotels, by the way. In many towns, there wasn't a single hotel that accepted Black guests, so families offered a room in their own home.
James: And did the book sell well?
Laura: Very well. You could order it by mail, and a big oil company sold it at its gas stations. Within a few years it covered most of the United States, and later editions even included places in Canada and Mexico.
James: So when did it stop?
Laura: In nineteen sixty-four, the Civil Rights Act made it illegal for hotels and restaurants to turn people away because of the color of their skin. A few years later, the last edition came out. Victor Green didn't live to see it. He had died in nineteen sixty. But he had once written that he was looking forward to the day when his guide would no longer be needed.
James: What do visitors say when they see the book?
Laura: Younger visitors are usually shocked. Older ones sometimes go very quiet. Last month an elderly man told me that his mother had always kept a copy in the car, right next to the map. As a child, he thought that every family had one.
James: That's a story I won't forget. Laura Bennett, thank you.
"""),
    'eng-exchange-call': (0.95, {'Grace': 'bf_emma', 'Ben': 'am_michael'}, """
Grace: Hello, Grace speaking.
Ben: Hi Grace, it's Ben. Ben Carter, from Ohio. I'm the exchange student who's moving in with you in September.
Grace: Oh, Ben! How lovely to hear your voice at last. We only know you from your emails. Are you getting nervous?
Ben: A little. Actually, that's why I'm calling. The list your school sent me has confused me completely. It says I need black trousers, a white shirt, and a tie. I've never worn a tie in my life.
Grace: Don't worry, hardly anybody can do it properly on the first day. You don't have to buy one, by the way. My brother left school last summer, and you can have his. Just bring black shoes. And no trainers, they're really strict about that.
Ben: Okay, black shoes, got it. And what about getting to school? I've had my driver's license for six months, so I was hoping I could drive.
Grace: I'm afraid not. You have to be seventeen to drive a car here, and you're sixteen, aren't you? Besides, we drive on the left. We normally cycle. It takes about a quarter of an hour, and there's an old bike of my dad's in the garage.
Ben: You cycle in the rain?
Grace: Ben, if we only cycled when it was dry, we'd never go anywhere.
Ben: All right. Next question. Your mom asked me whether I eat everything. I didn't want to be rude, so I said yes. But the truth is, I'm allergic to nuts.
Grace: Goodness, you must tell her! That's got nothing to do with being rude. She bakes a lot, and she puts nuts in almost everything. I'll let her know tonight.
Ben: Thanks. I feel better already. One more thing. What do people do on weekends? In my town, everybody goes to the football game on Friday night.
Grace: Well, there's football here as well, but it isn't your kind of football. I play in a band with some friends, and we practise on Sunday afternoons. You wrote that you play the drums, didn't you?
Ben: I did, but that was two years ago. I'm pretty rusty.
Grace: Perfect, so is our singer. Our drummer has just moved to Cardiff, so you'd be doing us a favour.
Ben: Then I'm in. Hey, is there anything I can bring you from the States?
Grace: Just one thing. My little sister doesn't believe that yellow school buses are real. Could you bring her a photograph of yourself in front of one?
Ben: That's easy. There's one parked right across the street.
Grace: Brilliant, she'll be over the moon. See you at the airport on the second of September, then.
Ben: See you there, Grace. And thanks for everything.
"""),
    'eng-language-machines': (1.0, {'Oliver': 'bm_george', 'Karen': 'af_sarah'}, """
Oliver: Good evening. You're listening to Tomorrow Today, and I'm Oliver Grant. You hold up your phone, it listens, and a second later it speaks perfect Japanese. So why should anybody still spend years learning a foreign language? I'm joined from Seattle by Doctor Karen Wells, who does research on language and technology. Doctor Wells, are language lessons a thing of the past?
Karen: Good evening, Oliver. I get asked that about once a week. My short answer is no. My long answer is that the reasons for learning a language are changing.
Oliver: In what way are they changing?
Karen: Translation software is excellent when the language is predictable. If you want to know when the train leaves, or what's in your soup, the machine will do a fine job. I use it myself. But it still has trouble with jokes, with irony, and with everything that people don't say out loud. When a British colleague tells me that my idea is quite interesting, the software translates the words. It doesn't tell me that they probably hate it.
Oliver: I couldn't possibly comment. But surely the software will get better?
Karen: Of course it will. That's why I don't think that's the strongest argument. The strongest argument is about people. Let me give you an example. We watched pairs of students who had to plan a trip together. Half of the pairs used a translation app. The other half had to manage with the little English they shared.
Oliver: And the app won, I suppose?
Karen: On speed, yes. The app group finished much earlier. But later we asked the students whether they would like to meet their partner again. In the group without the app, far more students said yes. They had laughed about their mistakes. They had used their hands. They had made an effort for each other, and people notice that.
Oliver: Don't schools have to change the way they teach, then?
Karen: They do. If homework means translating twenty sentences, the phone will do it before the student has sat down. I'd spend less time on that, and much more time on speaking, on listening, and on asking what a text is really trying to do. And I would use the software in class. Let students find its mistakes. Nothing makes a teenager happier than proving that a computer is wrong.
Oliver: One last question. Which language would you like to learn next?
Karen: Welsh. My grandmother grew up speaking it, and she stopped because at school she was told that it was useless. I'd like to find out what she lost. No app can do that for me.
Oliver: Doctor Karen Wells in Seattle, thank you very much indeed.
"""),
}


def turns(name):
    """Liste aus (Sprecher, Text, lange Pause davor)."""
    out, gap = [], False
    for line in TEXTS[name][2].strip().split('\n'):
        if not line.strip():
            gap = True
            continue
        who, text = line.split(': ', 1)
        out.append((who, text, gap))
        gap = False
    return out


def chunks(text):
    """Teilt in Stücke aus etwa zwei Sätzen. Sehr kurze Sätze bleiben bei ihren Nachbarn, sonst klingt die Stimme gehetzt."""
    out = []
    for s in re.findall(r'.+?[.!?]+"?(?=\s|$)', text):
        s = s.strip()
        if out and (len(out[-1]) < 40 or len(s) < 25 or (len(out[-1]) + len(s) < 170 and len(re.findall(r'[.!?](?=\s|$)', out[-1])) < 2)):
            out[-1] += ' ' + s
        else:
            out.append(s)
    assert ' '.join(out) == text, text
    return out


class Kokoro:
    def __init__(self, folder):
        import espeakng_loader
        import numpy as np
        import onnxruntime as ort
        from phonemizer.backend import EspeakBackend
        from phonemizer.backend.espeak.wrapper import EspeakWrapper
        self.np = np
        EspeakWrapper.set_library(espeakng_loader.get_library_path())
        try:
            EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
        except AttributeError:
            EspeakWrapper.data_path = espeakng_loader.get_data_path()
        self.tokens = {}
        for line in open(folder / 'tokens.txt', encoding='utf8'):
            line = line.rstrip('\n')
            i = line.rfind(' ')
            self.tokens[line[:i] or ' '] = int(line[i + 1:])
        self.styles = np.fromfile(folder / 'voices.bin', dtype=np.float32).reshape(len(VOICES), -1, 256)
        opt = ort.SessionOptions()
        opt.intra_op_num_threads = 4
        self.model = ort.InferenceSession(str(folder / 'model.onnx'), opt, providers=['CPUExecutionProvider'])
        self.g2p = {k: EspeakBackend(k, preserve_punctuation=True, with_stress=True) for k in ('en-us', 'en-gb')}

    def say(self, text, voice, speed):
        np = self.np
        p = self.g2p['en-gb' if voice[0] == 'b' else 'en-us'].phonemize([text], strip=True)[0]
        for a, b in (('ʲ', 'j'), ('r', 'ɹ'), ('x', 'k'), ('ɬ', 'l')):
            p = p.replace(a, b)
        ids = [self.tokens[c] for c in p if c in self.tokens]
        if len(ids) > 508:
            raise ValueError(f'Zu lang für einen Durchgang ({len(ids)} Token): {text}')
        feed = {}
        for i in self.model.get_inputs():
            if 'token' in i.name or 'input' in i.name:
                feed[i.name] = np.array([[0] + ids + [0]], dtype=np.int64)
            elif 'style' in i.name:
                feed[i.name] = self.styles[VOICES.index(voice)][len(ids)][None]
            else:
                feed[i.name] = np.array([speed], dtype=np.float32)
        a = self.model.run(None, feed)[0].reshape(-1)
        # Stille an den Rändern entfernen, damit nur die geplanten Pausen bleiben, und weich ein- und ausblenden.
        loud = np.flatnonzero(np.abs(a) > 0.01)
        a = a[max(0, loud[0] - 720):loud[-1] + 1920].copy()
        n = 360
        a[:n] *= np.linspace(0, 1, n)
        a[-n:] *= np.linspace(1, 0, n)
        # Lautstärke der Stimmen angleichen (Effektivwert der lauten Stellen).
        return a * (0.09 / np.sqrt(np.mean(a[np.abs(a) > 0.02] ** 2)))


def build(k, name, folder):
    import soundfile
    np = k.np
    speed, cast, _ = TEXTS[name]
    pause = lambda s: np.zeros(int(s * RATE), dtype=np.float32)
    parts = [pause(0.4)]
    for i, (who, text, long) in enumerate(turns(name)):
        if i:
            parts.append(pause(GAP_LONG if long else GAP_TURN))
        for j, c in enumerate(chunks(text)):
            if j:
                parts.append(pause(GAP_CHUNK))
            parts.append(k.say(c, cast[who], speed))
    parts.append(pause(0.5))
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / 'a.wav'
        soundfile.write(wav, np.concatenate(parts), RATE)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(wav), '-af', 'loudnorm=I=-18:TP=-1.5:LRA=11', '-ar', str(RATE), '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '48k', str(folder / f'{name}.mp3')], check=True)


if __name__ == '__main__':
    target = Path(__file__).resolve().parent.parent / 'public/media'
    target.mkdir(parents=True, exist_ok=True)
    kokoro = Kokoro(Path(os.environ['KOKORO_DIR']))
    for n in sys.argv[1:] or TEXTS:
        build(kokoro, n, target)
        print(n, 'fertig', flush=True)
