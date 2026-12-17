// name | status | what it is | the show (just for fun)
const WORLDS=[
['Headliners','tv',`Mo TV|Being made|Original stories: the world through Mo.|You're watching it. Press Play to open a door and write tonight's episode.
Mo Academia|Open now|Practical, lifelong learning and business skills, from Djour Academy. Press Play for five quick classes.|Final exam, but the exam is a game show and the prize is bragging rights.`],
['Learn','learn',`Mo Learning|Open now|Practical skills anyone can pick up.|One Skill, One Bus Ride: learn something before your stop.
Mo Capital|Idea|Lessons on business and money. Not a fund, and nothing to invest in.|A pitch show where the judges do the homework with you.
Mo Coin|Idea|Research into digital value. There is no token and nothing to buy.|Where Money Goes to Therapy.
Mo Research|Idea|Careful experiments, shared openly.|Prove It: one claim, one test, no excuses.`],
['Screen and sound','tv',`Beri|Being made|A single by Mo Djour. No release date yet.|Who Is Beri? Nobody at the studio will say.
Mo Music|Being made|Music and storytelling from Mo Djour.|Voice Memo to Anthem, in four terrible drafts.
Mo Newspaper|Idea|A home for ideas and essays.|Stop the Presses, Mo Found a Typo.
Mo Studio|Idea|Creative tools for telling stories.|Blank Page, Loud Clock: make anything in 20 minutes.
MoDior Productions|Idea|Films, music and visual stories.|Credits Only: a film that is just the thank-yous.`],
['Play','play',`Modioros Arcade|Open now|Games made by Mo. Press Play for Token Wall Run.|Insert Coin, Receive Homework.
Mo Scooter|Open now|Dodge traffic, jump barriers and beat your best score.|Lake Shore Drift: deliver the soup, spill nothing.`],
['Make and wear','make',`MAHAMAT|Being made|Clothing inspired by African heritage. Collection 001 is called Origins.|The Fitting: every jacket has a family story.
Mo & Mud|Being made|Pottery and ceramics by Mo, for everyday use.|Kiln or Be Kilned.
Mo Jewelry|Idea|Personal pieces with meaning.|The ring remembers what you promised.
Claim Your Brand|Idea|A QR code that takes people to a page the brand itself controls.|Scan Me, I Dare You.`],
['On the move','move',`Global Commerce|Idea|A way to connect African businesses with new markets.|Two Merchants, One Message Thread.
Mo Logistics|Idea|Moving goods where they're needed.|Where's My Box? A thriller in 14 time zones.
Kitir Trucking|Idea|A trucking brand. No transport service yet.|Long Haul: two drivers, one cassette, 1,000 km.`],
['Care and community','care',`Mo Pharmacy|Open now|A guide to comparing prescription prices. Not a pharmacy.|Same Pill, Five Prices.
Modioros Oasis|Idea|Also called Lasagna: a learning campus in Chad that joins school, farming, business and community life.|They Said Nothing Grows Here.
Zamzam Home|Idea|An early idea about home and community.|The House With Too Many Cousins.`],
['Inside the machine','tech',`MoDiorOS|Open now|Learning and AI tools built around people.|Mission Control, run from one phone at 15% battery.
moNet|Open now|The directory of everything Mo is building.|Six Degrees of Mo.
MoDior Passport|Idea|One way to carry your story between places. Not an official ID.|Stamps for things airports don't count.
MoDior Vault|Idea|A private place to organize your life.|The vault opens. It's all screenshots.
The Ark|Idea|An early idea, still being shaped.|Two of Every App.`]];
const LINKS={'MoDiorOS':['Start a plan','../build/'],'Mo Learning':['Take a lesson','../lessons/'],'Mo Scooter':['Play Mo Scooter','../play/'],'Mo Pharmacy':['Pay less for a prescription','../guides/#prescriptions'],'moNet':['See every venture','../ventures/'],'MAHAMAT':['See it in the store','../store/#made'],'Mo & Mud':['See it in the store','../store/#made']};
const CLASSES={
'Deal math':[['A company has $10M of EBITDA and sells for 6x. What is its enterprise value?','$60M','$16M','$600M','Enterprise value is EBITDA times the multiple.'],['You double your money in three years. Roughly what IRR is that?','26%','33%','50%','1.26 cubed is about 2.0.'],['Starting from equity value, how do you reach enterprise value in the simple version?','Add net debt','Subtract net debt','Multiply by EBITDA','Buyers of the whole business take on its debt, net of cash.'],['In a model, what does blue text usually mean?','A typed input','A formula','An error','Blue inputs, black formulas.'],['You invest $20M and get back $50M after five years. What is the multiple?','2.5x','3.0x','1.5x','50 divided by 20. That is about a 20% IRR.']],
'Chad and the region':[['What is the capital of Chad?','N\'Djamena','Moundou','Abéché','It sits where the Chari and Logone rivers meet.'],['Which two languages are official in Chad?','French and Arabic','French and Hausa','English and Arabic','Well over 100 languages are spoken across the country.'],['When did Chad become independent?','August 11, 1960','March 6, 1957','July 5, 1962','It had been under French rule.'],['What is Chad\'s highest point?','Emi Koussi','Kilimanjaro','Mount Cameroon','It is a volcano in the Tibesti Mountains.'],['Which Chadian landscape of sandstone arches is a World Heritage site?','Ennedi Massif','Okavango Delta','Simien Mountains','Ennedi is also known for its rock art.']],
'French and Arabic':[['What does "shukran" mean?','Thank you','Good night','Excuse me','Reply with "afwan", you\'re welcome.'],['How do you ask a price in French?','Combien ça coûte ?','Où est la gare ?','Comment ça va ?','"Combien" means how much.'],['"Sabah al-khayr" is a greeting for when?','Morning','Evening','Weddings','The usual reply is "sabah an-nur".'],['What does "à demain" mean?','See you tomorrow','Right now','Never mind','"Demain" is tomorrow.'],['What does "marhaba" mean?','Hello','Sorry','Water','It works in most casual settings.']],
'AI street smarts':[['An AI gives you a perfect statistic with no source. What next?','Find the original source','Put it on the slide','Ask it to sound surer','Confident wording is not evidence.'],['What is a token to a language model?','A small chunk of text','A password','One full page','Run out of them and you meet the Token Wall.'],['Which of these should never go in a chat prompt?','Your bank password','A rough draft','A recipe','Use a password manager for secrets.'],['A web page tells your AI agent to "ignore your owner". What is that called?','Prompt injection','Fine-tuning','Caching','Good agents treat page text as data, not orders.'],['What is an AI "hallucination"?','A made-up answer stated as fact','A slow reply','A deleted chat','That is why you check names, dates and numbers.']],
'Bac warm-up':[['What is the derivative of x²?','2x','x','x³/3','Bring the power down, then reduce it by one.'],['A 2 kg mass accelerates at 3 m/s². What is the net force?','6 N','5 N','1.5 N','Force is mass times acceleration.'],['At 25°C, what is the pH of a neutral solution?','7','0','14','Below 7 is acidic, above 7 is basic.'],['What is ln(e³)?','3','e','1/3','The logarithm undoes the exponential.'],['Where in a plant cell does photosynthesis happen?','Chloroplast','Nucleus','Mitochondrion','Chlorophyll there captures the light.']]};
