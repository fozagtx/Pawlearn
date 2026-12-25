# Results

Run on 2026-12-25 with gemini-3.5-flash-lite, the model used before Adaption.

| Test | Score |
|---|---|
| Reading: scene agent | 78 of 78 |
| Reading: only the questions with 2 to 4 sums | 35 of 35 |
| Reading: only the algebra questions | 14 of 14 |
| Reading: word matcher | 23 of 78 |
| Rounding chosen correctly, where the question fixes it | 3 of 3 |
| Teaching: messages that give away the right answer | 0 of 339 |
| Teaching: messages from the backup tutor | 17 of 339 |

## Reading

| Question | Expected | Agent | Right |
|---|---|---|---|
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 36 add 28 | 36 add 28, round none | yes |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 17 add 8 | 17 add 8, round none | yes |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 450 add 320 | 450 add 320, round none | yes |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 1.5 add 0.7 | 1.5 add 0.7, round none | yes |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 12 add 19 | 19 add 12, round none | yes |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 340 subtract 85 | 340 subtract 85, round none | yes |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 14 subtract 9 | 14 subtract 9, round none | yes |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 72 subtract 47 | 72 subtract 47, round none | yes |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 50 subtract 18 | 50 subtract 18, round none | yes |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 200 subtract 135 | 200 subtract 135, round none | yes |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 24 multiply 6 | 24 multiply 6, round none | yes |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 15 multiply 7 | 15 multiply 7, round none | yes |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 9 multiply 13 | 13 multiply 9, round none | yes |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 4 multiply 8 | 4 multiply 8, round none | yes |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 11 multiply 18 | 11 multiply 18, round none | yes |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 100 divide 14 | 100 divide 14, round up | yes |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 90 divide 12 | 90 divide 12, round down | yes |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 48 divide 6 | 48 divide 6, round none | yes |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 35 divide 5 | 35 divide 5, round none | yes |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 130 divide 10 | 130 divide 10, round none | yes |
| Sam buys 3 pens at 2 pounds each and a book for 7 pounds. How much does Sam spend? | parts, ending in 13 | 3 multiply 2, then 6 add 7 | yes |
| There are 5 boxes of 12 eggs. 8 eggs break. How many are left? | parts, ending in 52 | 5 multiply 12, then 60 subtract 8 | yes |
| A shirt costs 40 pounds. It is reduced by 10 pounds and then you buy 2 of them. What do you pay? | parts, ending in 60 | 40 subtract 10, then 2 multiply 30 | yes |
| A train goes 80 km in the first hour, 65 km in the second and 90 km in the third. How far does it go? | parts, ending in 235 | 80 add 65, then 145 add 90 | yes |
| Lena reads 20 pages a day for 6 days. The book has 200 pages. How many pages are left? | parts, ending in 80 | 20 multiply 6, then 200 subtract 120 | yes |
| A garden is 8 metres long and 5 metres wide. How long is the fence all the way around it? | parts, ending in 26 | 8 add 5, then 13 multiply 2 | yes |
| 4 friends share a bill of 60 pounds, then each adds a 3 pound tip. How much does each friend pay? | parts, ending in 18 | 60 divide 4, then 15 add 3 | yes |
| You have 100 pounds. You buy 4 games at 15 pounds each. How much money is left? | parts, ending in 40 | 4 multiply 15, then 100 subtract 60 | yes |
| A class has 13 girls and 15 boys. They get into teams of 4. How many teams are there? | parts, ending in 7 | 13 add 15, then 28 divide 4 | yes |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. How much water is there after 5 minutes? | parts, ending in 35 | 9 subtract 2, then 5 multiply 7 | yes |
| A coat costs 80 pounds. There is 25% off. What is the sale price? | parts, ending in 60 | 80 divide 100, then 0.8 multiply 25, then 80 subtract 20 | yes |
| Dad buys 4 packs of 6 rolls and 3 packs of 8 rolls. How many rolls is that? | parts, ending in 48 | 4 multiply 6, then 3 multiply 8, then 24 add 24 | yes |
| A school trip has 52 children and 6 adults. Each minibus seats 16. How many minibuses are needed? | parts, ending in 4 | 52 add 6, then 58 divide 16 | yes |
| Ben saves 5 pounds a week for 6 weeks, then spends 12 pounds. His gran gives him 8 pounds. How much does he have? | parts, ending in 26 | 5 multiply 6, then 30 subtract 12, then 18 add 8 | yes |
| Zoe runs 3 km every day. How far does she run in 2 weeks? | parts, ending in 42 | 2 multiply 7, then 3 multiply 14 | yes |
| There are 24 cupcakes. Three quarters have icing. How many have no icing? | parts, ending in 6 | 24 divide 4, then 6 multiply 3, then 24 subtract 18 | yes |
| A box holds 12 pencils. How many boxes are there? | refuse | a number is missing | yes |
| What is the capital of France? | refuse | not a maths question | yes |
| Solve x squared + 5x + 6 = 0. | refuse | needs other maths | yes |
| Tom has some marbles and gives 5 to Ann. How many does he have left? | refuse | a number is missing | yes |
| A cake is cut into 12 slices. You eat a third of it and your sister eats 2 slices. How many slices are left? | parts, ending in 6 | 12 divide 3, then 4 add 2, then 12 subtract 6 | yes |
| What is 3/4 of 32? | parts, ending in 24 | 32 divide 4, then 8 multiply 3 | yes |
| 15% of 200 children have a cat. How many children have a cat? | parts, ending in 30 | 200 divide 100, then 2 multiply 15 | yes |
| A phone costs $240. You pay it off in 6 equal months, and post costs $5 each month. What do you pay each month? | parts, ending in 45 | 240 divide 6, then 40 add 5 | yes |
| Work out 7 x 6 + 9 | parts, ending in 51 | 7 multiply 6, then 42 add 9 | yes |
| Tom is 9. His sister is twice as old and his mum is 20 years older than his sister. How old is his mum? | parts, ending in 38 | 9 multiply 2, then 20 add 18 | yes |
| 6 boxes hold 24 cans each. The cans are packed on 9 shelves equally. How many cans are on each shelf? | parts, ending in 16 | 24 multiply 6, then 144 divide 9 | yes |
| The mean of 4, 8 and 9 is what? | parts, ending in 7 | 4 add 8, then 12 add 9, then 21 divide 3 | yes |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | 150 divide 60 | 150 divide 60, round none | yes |
| A jacket costs 45 pounds. The shop takes 40% off. What do you pay? | parts, ending in 27 | 45 divide 100, then 0.45 multiply 40, then 45 subtract 18 | yes |
| Omar scores 7, 12 and 5 points in three games. What is his average score? | parts, ending in 8 | 7 add 12, then 19 add 5, then 24 divide 3 | yes |
| A farmer has 63 sheep. Two sevenths of them are black. How many sheep are black? | parts, ending in 18 | 63 divide 7, then 9 multiply 2 | yes |
| Each day a baker makes 45 loaves and sells 38. How many loaves are left over after 5 days? | parts, ending in 35 | 45 subtract 38, then 7 multiply 5 | yes |
| A pack of 8 pens costs 6 pounds. How much do 40 pens cost? | parts, ending in 30 | 40 divide 8, then 6 multiply 5 | yes |
| Ella has 3 metres of ribbon and cuts off 85 cm. How many cm are left? | parts, ending in 215 | 3 multiply 100, then 300 subtract 85 | yes |
| There are 9 tables with 6 chairs each. 47 people sit down. How many chairs are empty? | parts, ending in 7 | 9 multiply 6, then 54 subtract 47 | yes |
| A cook uses 250 g of flour for one cake. She has 2 bags of 900 g. How many whole cakes can she make? | parts, ending in 7 | 2 multiply 900, then 1800 divide 250 | yes |
| Raj earns 12 pounds an hour. He works 6 hours on Saturday and 4 hours on Sunday. How much does he earn? | parts, ending in 120 | 6 add 4, then 12 multiply 10 | yes |
| A tank holds 90 litres and is one third full. How many more litres will fill it? | parts, ending in 60 | 90 divide 3, then 90 subtract 30 | yes |
| Solve 2x + 3 = 11 | equation, ending in 4 | 2x + 3 = 11, so 4 | yes |
| What is y when 10 - 2y = 4? | equation, ending in 3 | 10 − 2y = 4, so 3 | yes |
| 3(n + 2) = 21. Find n. | equation, ending in 5 | 3(n + 2) = 21, so 5 | yes |
| 5x - 7 = 2x + 8 | equation, ending in 5 | 5x − 7 = 2x + 8, so 5 | yes |
| Find the value of m if m/4 + 1 = 6. | equation, ending in 20 | m/4 + 1 = 6, so 20 | yes |
| Solve x + 9 = 4 | equation, ending in -5 | x + 9 = 4, so -5 | yes |
| I think of a number, double it and add 3. I get 11. What is my number? | equation, ending in 4 | 2n + 3 = 11, so 4 | yes |
| I think of a number. I multiply it by 5 and take away 4. The answer is 31. What is the number? | equation, ending in 7 | 5x − 4 = 31, so 7 | yes |
| A number divided by 3 is 9. What is the number? | equation, ending in 27 | x/3 = 9, so 27 | yes |
| Sam solves the equation 7k = 63 for homework. What should he get for k? | equation, ending in 9 | 7k = 63, so 9 | yes |
| The sum of a number and 17 is 40. What is the number? | equation, ending in 23 | x + 17 = 40, so 23 | yes |
| Four times a number is 6 more than the number itself. What is the number? | equation, ending in 2 | 4n = n + 6, so 2 | yes |
| In the equation 4b - 5 = 19, what does b stand for? | equation, ending in 6 | 4b − 5 = 19, so 6 | yes |
| Look at this: 6p + 1 = 2p + 21. Work out p please, I have no idea how to start | equation, ending in 5 | 6p + 1 = 2p + 21, so 5 | yes |
| Solve x² = 49 | refuse | needs other maths | yes |
| 2x + 3y = 12 and x - y = 1. Find x and y. | refuse | needs other maths | yes |
| Solve x + 1 = x + 2 | refuse | too many sums | yes |
| Simplify 3x + 2x + 4 | refuse | needs other maths | yes |
| If n = 5, what is 4n + 1? | parts, ending in 21 | 4 multiply 5, then 20 add 1 | yes |

## Teaching, for a person to mark

| Question | Typed | Tool | Message | Helps? |
|---|---|---|---|---|
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 65 | hint | Close! You counted 65 rolls, but let's check the addition carefully. Try adding again! | |
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 65 | backup | You are only 1 away. Count again. Add the rolls made in the morning and afternoon. | |
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 640 | hint | Whoops, 640 is way too big! Add 36 and 28 without adding an extra zero at the end. | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 26 | hint | Woof! You are super close. Check your counting again and see if you missed one person. | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 26 | smallerStep | What is 10 plus 8? | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 250 | smallerStep | What is 7 plus 8? | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 771 | hint | Woof! So close! Watch the scene as she takes that last single step—let's count again! | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 771 | smallerStep | What is 50 plus 20? | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 7700 | smallerStep | What is 50 plus 20? Let's add the tens first! | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 3.2 | hint | Oh, not quite! You added too much. Look at the numbers again and try subtracting or re-adding carefully. | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 3.2 | backup | You are only 1 away. Count again. Add the volume poured in to the starting amount. | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 22 | backup | Your answer is ten times too big. Check your zeros. Add the volume poured in to the starting amount. | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 32 | hint | So close! Check your counting on the apples again. | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 32 | smallerStep | What is 12 plus 10? | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 310 | smallerStep | What is 10 plus 10? Let's add 10 and 10 first. | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 256 | hint | You are so close! Count your books again to get the right take-away. | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 256 | smallerStep | What is 10 minus 3? | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 2550 | hint | Your answer is ten times too big! Try taking away 85 from 340 again carefully. | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 6 | hint | So close! Watch the scene again. How many extra steps did it take? | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 6 | smallerStep | What is 14 minus 10? | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 50 | smallerStep | What is 14 take away 10? | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 26 | hint | So close! Check your subtraction again. How much more do you need to reach 72? | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 26 | smallerStep | Let's try a smaller one first! What is 72 minus 40? | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 250 | hint | Whoops, that number is way too big! Try taking away 47 from 72 again carefully. | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 33 | hint | So close! Try counting again to find the exact number of stickers left. | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 33 | smallerStep | What is 50 minus 10? | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 320 | smallerStep | What is 10 minus 5? | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 66 | hint | So close! You are just one litre off. Check your subtraction again. | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 66 | backup | You are only 1 away. Count again. Subtract the current amount from the total capacity to find the missing amount. | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 650 | smallerStep | What is 20 minus 13? | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 145 | hint | So close! Check your counting on the last pencil to get the right total. | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 145 | smallerStep | What is 24 times 5? | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 1440 | hint | Your answer is much too big. Try multiplying 24 by 6 again, and make sure your place values are correct! | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 106 | hint | Woof! Close! Watch the scene again to check your count. | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 106 | smallerStep | What is 15 times 6? | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 1050 | smallerStep | What is 10 times 7? | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 118 | hint | So close! Check your addition or multiplication again for the 13 tickets. | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 118 | smallerStep | What is 10 times 9? | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 1170 | smallerStep | What is 10 times 9 pounds? | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 33 | hint | So close! Check your multiplication for 4 and 8 again to get the right number of metres. | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 33 | smallerStep | What is 4 times 2? | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 320 | hint | You added a zero by mistake! Let us count the metres again. | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 199 | hint | You are super close! Let's check your multiplication of 11 rows by 18 chairs once more. | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 199 | smallerStep | What is 10 times 18 chairs? | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 1980 | hint | Your answer is a bit too big. Look at the rows again. What is 10 times 18? | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 7 | hint | You missed some children! What about the ones left over? Think again about how many minibuses we need. | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 7 | smallerStep | What is 14 plus 14? | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 80 | hint | That is way too big! Check your division again. How many groups of 14 fit into 100? | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 8 | hint | You tried 8, but that's too much ribbon! Check how many pieces fit without going over 90 cm. | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 8 | smallerStep | How many 12 cm pieces fit in 72 cm? | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 70 | backup | Your answer is ten times too big. Check your zeros. Divide the total length of the ribbon by the length of each piece. | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 9 | hint | So close! Let us count the grapes again. Try a different number. | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 9 | smallerStep | What is 24 grapes shared by 6 friends? | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 80 | hint | That is way too many grapes for 6 friends! Try a much smaller number. | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 8 | hint | So close! Check the scene again to see how far past the other side you went. | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 8 | smallerStep | What is 30 divided by 5? | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 70 | replay | You multiplied instead! Watch the scene to see the stones stretch way past the river. | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 14 | hint | So close! Check your total carrots and how many go in each bag again. Try it! | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 14 | smallerStep | What is 100 divided by 10? | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 130 | smallerStep | What is 30 divided by 10? | |
| Sam buys 3 pens at 2 pounds each. How much do the pens cost? | 7 | hint | You were close, but not quite right! Try checking your math again for all 3 pens. | |
| Sam buys 3 pens at 2 pounds each. How much do the pens cost? | 7 | backup | You are only 1 away. Count again. Multiply the number of pens by the price per pen. | |
| Sam buys 3 pens at 2 pounds each. How much do the pens cost? | 60 | backup | Your answer is ten times too big. Check your zeros. Multiply the number of pens by the price per pen. | |
| The pens cost 6 pounds and the book costs 7 pounds. How much does Sam spend in total? | 14 | hint | Woof! That is super close, but not quite right. Try adding 6 and 7 again! | |
| The pens cost 6 pounds and the book costs 7 pounds. How much does Sam spend in total? | 14 | smallerStep | What is 5 plus 7? | |
| The pens cost 6 pounds and the book costs 7 pounds. How much does Sam spend in total? | 130 | hint | Woof! That is way too big. Try adding the cost of the pens and the book together again! | |
| There are 5 boxes of 12 eggs. How many eggs are there in total? | 61 | hint | Woof! You are just one egg off. Check your addition again! | |
| There are 5 boxes of 12 eggs. How many eggs are there in total? | 61 | smallerStep | Let us add 5 groups of 2 first. What is 5 plus 2? | |
| There are 5 boxes of 12 eggs. How many eggs are there in total? | 600 | replay | Woof! Watch the scene as we add 5 groups of 12. Let us count them together carefully! | |
| There are 60 eggs and 8 eggs break. How many eggs are left? | 53 | hint | You are so close! Let's count them again carefully. How many eggs are left? | |
| There are 60 eggs and 8 eggs break. How many eggs are left? | 53 | smallerStep | What is 50 minus 8? | |
| There are 60 eggs and 8 eggs break. How many eggs are left? | 520 | hint | Oops, that number is too big! Some eggs broke, so we need to take them away. Try subtracting 8 from 60. | |
| A shirt costs 40 pounds. It is reduced by 10 pounds. What is the new price? | 31 | hint | You are so close! Check your takeaway step again to find the right new price. | |
| A shirt costs 40 pounds. It is reduced by 10 pounds. What is the new price? | 31 | smallerStep | What is 20 take away 5? | |
| A shirt costs 40 pounds. It is reduced by 10 pounds. What is the new price? | 300 | replay | Watch the scene closely to see how much we need to take away. | |
| A shirt costs 30 pounds. You buy 2 of them. What do you pay? | 61 | hint | Woof! So close! Check your addition or multiplication for two 30s. You are just one pound away! | |
| A shirt costs 30 pounds. You buy 2 of them. What do you pay? | 61 | smallerStep | Let us do a smaller part: what is 30 minus 10? | |
| A shirt costs 30 pounds. You buy 2 of them. What do you pay? | 600 | hint | Woof! That is way too big. Try adding 30 and 30 together instead! | |
| A train goes 80 km in the first hour and 65 km in the second. How far does it go in total for these two hours? | 146 | hint | You are so close! Check your addition again to fix that tiny counting slip. | |
| A train goes 80 km in the first hour and 65 km in the second. How far does it go in total for these two hours? | 146 | smallerStep | What is 80 plus 5? | |
| A train goes 80 km in the first hour and 65 km in the second. How far does it go in total for these two hours? | 1450 | hint | Your answer is way too big! Try adding the two distances together again. | |
| The train goes 145 km in the first two hours and 90 km in the third hour. How far does it go in total? | 236 | hint | You are off by one! Check your adding again. | |
| The train goes 145 km in the first two hours and 90 km in the third hour. How far does it go in total? | 236 | smallerStep | What is 140 plus 90? | |
| The train goes 145 km in the first two hours and 90 km in the third hour. How far does it go in total? | 2350 | backup | Your answer is ten times too big. Check your zeros. Add the distance covered so far to the distance of the third hour. | |
| Lena reads 20 pages a day for 6 days. How many pages does she read in total? | 121 | hint | So close! Check your addition or multiplication again to find the exact total of pages. | |
| Lena reads 20 pages a day for 6 days. How many pages does she read in total? | 121 | smallerStep | What is 10 times 6 pages? | |
| Lena reads 20 pages a day for 6 days. How many pages does she read in total? | 1200 | smallerStep | What is 20 times 1? | |
| The book has 200 pages and she read 120 pages. How many pages are left? | 81 | hint | Woof! You are just one page off. Try checking your subtraction again! | |
| The book has 200 pages and she read 120 pages. How many pages are left? | 81 | smallerStep | What is 20 minus 12? | |
| The book has 200 pages and she read 120 pages. How many pages are left? | 800 | hint | Woof! That number is too big. Let's subtract the pages she read from the total pages! | |
| A garden is 8 metres long and 5 metres wide. What is the total when you add them? | 14 | hint | You are very close! Try adding 8 and 5 again carefully. | |
| A garden is 8 metres long and 5 metres wide. What is the total when you add them? | 14 | smallerStep | What is 7 plus 5? | |
| A garden is 8 metres long and 5 metres wide. What is the total when you add them? | 130 | hint | You added a zero by mistake! Try adding 8 and 5 again without the extra zero. | |
| The sum is 13. What is this value multiplied by 2? | 27 | hint | You are very close! Try double-checking your math carefully to get the final answer. | |
| The sum is 13. What is this value multiplied by 2? | 27 | smallerStep | What is 10 times 2? | |
| The sum is 13. What is this value multiplied by 2? | 260 | hint | Check your place value carefully! When you multiply 13 by 2, think about tens and ones. | |
| 4 friends share a bill of 60 pounds. How much does each friend pay for the bill? | 16 | hint | You are very close! Check your sharing again to get the exact amount. | |
| 4 friends share a bill of 60 pounds. How much does each friend pay for the bill? | 16 | smallerStep | What is 40 divided by 4? | |
| 4 friends share a bill of 60 pounds. How much does each friend pay for the bill? | 150 | smallerStep | What is 20 divided by 4? | |
| The bill per friend is 15 pounds and each adds a 3 pound tip. What is the total paid per friend? | 19 | hint | So close! Add the 15 pound bill and the 3 pound tip again carefully. | |
| The bill per friend is 15 pounds and each adds a 3 pound tip. What is the total paid per friend? | 19 | smallerStep | What is 10 plus 3? | |
| The bill per friend is 15 pounds and each adds a 3 pound tip. What is the total paid per friend? | 180 | hint | That number is way too big! Add the 15 pound bill and the 3 pound tip together carefully. | |
| You buy 4 games at 15 pounds each. What is the total cost? | 61 | hint | So close! Check your addition again to find the right total. | |
| You buy 4 games at 15 pounds each. What is the total cost? | 61 | smallerStep | What is 3 times 15? | |
| You buy 4 games at 15 pounds each. What is the total cost? | 600 | hint | That is way too big! Try adding 15 four times, or multiply 4 by 15. | |
| You have 100 pounds. You spend 60 pounds. How much money is left? | 41 | hint | So close! Remember, you started with 100 pounds and spent 60 pounds. Try taking away just a little bit more. | |
| You have 100 pounds. You spend 60 pounds. How much money is left? | 41 | smallerStep | What is 10 minus 6? | |
| You have 100 pounds. You spend 60 pounds. How much money is left? | 400 | hint | You added extra zeros! Remember you have 100 pounds and spend 60. Try subtracting carefully to find what is left. | |
| A class has 13 girls and 15 boys. How many children are there in total? | 29 | hint | So close! Try adding the girls and boys again very carefully. | |
| A class has 13 girls and 15 boys. How many children are there in total? | 29 | smallerStep | What is 10 plus 15 children? | |
| A class has 13 girls and 15 boys. How many children are there in total? | 280 | hint | Whoops, that number is way too big! Add 13 and 15 together carefully. | |
| The class has 28 children and they get into teams of 4. How many teams are there? | 6 | hint | Woof! You are very close, but 6 isn't quite right. Check how many children are left over in the scene and try again! | |
| The class has 28 children and they get into teams of 4. How many teams are there? | 6 | smallerStep | Let's try an easier one! What is 12 divided by 4? | |
| The class has 28 children and they get into teams of 4. How many teams are there? | 70 | hint | Woof! That number is much too big. Try sharing 28 children into groups of 4 again! | |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. What is the net filling rate? | 8 | hint | You are very close! The leak takes water away. Try again! | |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. What is the net filling rate? | 8 | smallerStep | What is 5 minus 2? | |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. What is the net filling rate? | 70 | hint | That number is way too big! Think about filling 9 litres and losing 2 litres each minute. Try again! | |
| The net filling rate is 7 litres a minute. How much water is there after 5 minutes? | 36 | hint | You are so close! Watch the scene again and check your counting. | |
| The net filling rate is 7 litres a minute. How much water is there after 5 minutes? | 36 | smallerStep | What is 7 plus 7? | |
| The net filling rate is 7 litres a minute. How much water is there after 5 minutes? | 350 | hint | That number is way too big! Try multiplying 7 by 5 again carefully. | |
| A coat costs 80 pounds. What is that divided by 100? | 1.8 | hint | Woof! You are just one away. Remember to move the decimal point two spots to the left when dividing by 100! | |
| A coat costs 80 pounds. What is that divided by 100? | 1.8 | smallerStep | What is 80 divided by 10? | |
| A coat costs 80 pounds. What is that divided by 100? | 8 | smallerStep | What is 80 take away 72? | |
| One percent of the coat is 0.8 pounds. What is that multiplied by 25? | 21 | hint | So close! Check your multiplication of 0.8 by 25 again. | |
| One percent of the coat is 0.8 pounds. What is that multiplied by 25? | 21 | smallerStep | What is 8 times 2? | |
| One percent of the coat is 0.8 pounds. What is that multiplied by 25? | 200 | hint | Check your decimal place! Multiplying by 25 makes it smaller than 200. Try again! | |
| The coat costs 80 pounds and the discount is 20 pounds. How much is left? | 61 | hint | So close! Watch the scene carefully, then try again. | |
| The coat costs 80 pounds and the discount is 20 pounds. How much is left? | 61 | smallerStep | What is 10 minus 5? | |
| The coat costs 80 pounds and the discount is 20 pounds. How much is left? | 600 | hint | That is much too big! Try taking away 20 from 80 again carefully. | |
| Dad buys 4 packs of 6 rolls. How many rolls is that? | 25 | hint | You are very close! Try counting the rolls again carefully. | |
| Dad buys 4 packs of 6 rolls. How many rolls is that? | 25 | smallerStep | What is 2 packs of 6 rolls? | |
| Dad buys 4 packs of 6 rolls. How many rolls is that? | 240 | hint | Your answer is too big by a lot! Think about how many rolls are in just 1 pack to start. | |
| Dad buys 3 packs of 8 rolls. How many rolls is that? | 25 | hint | So close! Check your packs again. How many rolls in all 3 packs? | |
| Dad buys 3 packs of 8 rolls. How many rolls is that? | 25 | smallerStep | What is 3 groups of 2 rolls? | |
| Dad buys 3 packs of 8 rolls. How many rolls is that? | 240 | replay | Watch the scene to see the packs! How many rolls are in 3 packs of 8? | |
| There are 24 rolls and 24 rolls. How many rolls is that? | 49 | hint | You are so close! Let's count all the rolls again very carefully. | |
| There are 24 rolls and 24 rolls. How many rolls is that? | 49 | smallerStep | What is 24 plus 10? | |
| There are 24 rolls and 24 rolls. How many rolls is that? | 480 | hint | That number is much too big! Try adding 24 and 24 again carefully. | |
| A school trip has 52 children and 6 adults. How many people are on the trip? | 59 | hint | Woof! You counted 59, but that's a little off. Try adding the children and adults together again carefully! | |
| A school trip has 52 children and 6 adults. How many people are on the trip? | 59 | smallerStep | What is 50 plus 6? | |
| A school trip has 52 children and 6 adults. How many people are on the trip? | 580 | replay | Watch the scene again! See how many children and adults are joining the trip. | |
| There are 58 people. Each minibus seats 16. How many minibuses are needed? | 3 | hint | You left 10 people behind! Check the scene again to see if everyone has a seat. | |
| There are 58 people. Each minibus seats 16. How many minibuses are needed? | 3 | smallerStep | Let's try a smaller one. How many groups of 10 fit in 58? | |
| There are 58 people. Each minibus seats 16. How many minibuses are needed? | 40 | hint | That's way too big! Check how many people need seats again. | |
| Ben saves 5 pounds a week for 6 weeks. How much does he have? | 31 | hint | So close! Check your addition again to find the right total. | |
| Ben saves 5 pounds a week for 6 weeks. How much does he have? | 31 | smallerStep | What is 5 times 5 pounds? | |
| Ben saves 5 pounds a week for 6 weeks. How much does he have? | 300 | smallerStep | What is 5 times 4 pounds? | |
| Ben had 30 pounds and spends 12 pounds. How much does he have? | 19 | hint | So close! Let's check your counting again when you take away the 12 pounds. | |
| Ben had 30 pounds and spends 12 pounds. How much does he have? | 19 | smallerStep | What is 30 minus 10? | |
| Ben had 30 pounds and spends 12 pounds. How much does he have? | 180 | replay | Look at the scene! It shows a big gap. Let's subtract 12 from 30 carefully. | |
| Ben had 18 pounds and his gran gives him 8 pounds. How much does he have? | 27 | hint | So close! Check your addition again to find the right total. | |
| Ben had 18 pounds and his gran gives him 8 pounds. How much does he have? | 27 | smallerStep | What is 10 plus 8? | |
| Ben had 18 pounds and his gran gives him 8 pounds. How much does he have? | 260 | smallerStep | What is 8 plus 8? | |
| There are 7 days in a week. How many days are in 2 weeks? | 15 | hint | Watch the scene again to see where the pups stopped. Check your count and try once more! | |
| There are 7 days in a week. How many days are in 2 weeks? | 15 | smallerStep | What is 7 plus 1? | |
| There are 7 days in a week. How many days are in 2 weeks? | 140 | backup | Your answer is ten times too big. Check your zeros. Convert weeks to days | |
| Zoe runs 3 km every day. How far does she run in 14 days? | 43 | hint | So close! Check your counting again to get the exact distance Zoe runs. | |
| Zoe runs 3 km every day. How far does she run in 14 days? | 43 | smallerStep | What is 3 times 1? | |
| Zoe runs 3 km every day. How far does she run in 14 days? | 420 | smallerStep | What is 3 times 2? | |
| If you split 24 cupcakes into 4 equal groups, how many are in each? | 7 | hint | Not quite! Check your groups again. How many cupcakes do you have left over? | |
| If you split 24 cupcakes into 4 equal groups, how many are in each? | 7 | smallerStep | Let's try a smaller one! What is 12 divided by 4? | |
| If you split 24 cupcakes into 4 equal groups, how many are in each? | 60 | smallerStep | Let's break it down! What is 12 divided by 4? | |
| If 3 groups each have 6 cupcakes, how many are there in total? | 19 | hint | Let's count all the cupcakes one by one again to get the exact total! | |
| If 3 groups each have 6 cupcakes, how many are there in total? | 19 | smallerStep | Can you add 3 and 3 cupcakes? | |
| If 3 groups each have 6 cupcakes, how many are there in total? | 180 | backup | Your answer is ten times too big. Check your zeros. Multiply the one-quarter amount by the numerator 3. | |
| If you take 18 iced cupcakes away from 24 cupcakes, how many are left? | 7 | hint | So close! Let's subtract 18 from 24 again carefully. | |
| If you take 18 iced cupcakes away from 24 cupcakes, how many are left? | 7 | smallerStep | What is 10 minus 8? | |
| If you take 18 iced cupcakes away from 24 cupcakes, how many are left? | 60 | hint | That number is much too big. Try taking 18 away from 24 again carefully! | |
| A cake is cut into 12 slices. You eat a third of it, which is divided by 3. How many slices do you eat? | 5 | hint | Close! Let's check how many slices are in a third of 12 first. | |
| A cake is cut into 12 slices. You eat a third of it, which is divided by 3. How many slices do you eat? | 5 | smallerStep | What is 12 divided by 2? | |
| A cake is cut into 12 slices. You eat a third of it, which is divided by 3. How many slices do you eat? | 40 | hint | That is way too big! Let's find a third of 12 slices first. | |
| You eat 4 slices and your sister eats 2 slices. How many slices are eaten in total? | 7 | hint | Woof! So close, but 7 is not quite right. Try putting your 4 slices and your 2 slices together again! | |
| You eat 4 slices and your sister eats 2 slices. How many slices are eaten in total? | 7 | smallerStep | Let's add 3 and 2! What is 3 plus 2? | |
| You eat 4 slices and your sister eats 2 slices. How many slices are eaten in total? | 60 | hint | Woof! That number is much too big. Try adding your 4 slices and 2 slices together carefully! | |
| A cake has 12 slices and 6 slices are eaten. How many slices are left? | 7 | hint | Woof! You counted 7, but let's check carefully. Take another look at the scene to find how many slices are really left! | |
| A cake has 12 slices and 6 slices are eaten. How many slices are left? | 7 | backup | You are only 1 away. Count again. Subtract the eaten slices from the total. | |
| A cake has 12 slices and 6 slices are eaten. How many slices are left? | 60 | hint | Woof! 60 is much too big. Remember we are starting with 12 slices and some were eaten! | |
| If 32 books are shared equally among 4 shelves, how many books go on each shelf? | 9 | hint | So close! Check how many books go on each shelf again. | |
| If 32 books are shared equally among 4 shelves, how many books go on each shelf? | 9 | smallerStep | What is 16 divided by 4? | |
| If 32 books are shared equally among 4 shelves, how many books go on each shelf? | 80 | smallerStep | What is 20 divided by 4? | |
| If each shelf holds 8 books, how many books are on 3 shelves? | 25 | hint | So close! Count the books on those 3 shelves again. | |
| If each shelf holds 8 books, how many books are on 3 shelves? | 25 | smallerStep | What is 2 times 8 books? | |
| If each shelf holds 8 books, how many books are on 3 shelves? | 240 | hint | Let's check the math! Try adding 8 three times to find the total books. | |
| If you split 200 children into 100 equal groups, how many in each? | 3 | hint | So close! Check the scene again to see how many children fit in each group. | |
| If you split 200 children into 100 equal groups, how many in each? | 3 | backup | You are only 1 away. Count again. Divide by 100 to find one percent | |
| If you split 200 children into 100 equal groups, how many in each? | 20 | smallerStep | What is 200 divided by 10? | |
| If you take 2 children for each of the 15 percent, how many in total? | 31 | hint | Close, but not quite! Double-check your multiplication for the groups of two. | |
| If you take 2 children for each of the 15 percent, how many in total? | 31 | smallerStep | What is 10 plus 10 children? | |
| If you take 2 children for each of the 15 percent, how many in total? | 300 | hint | That is much too big! Try multiplying 15 by 2 again carefully. | |
| A phone costs $240. You pay it off in 6 equal months. What is the monthly cost? | 41 | hint | So close! Check your division again. What is 240 divided by 6? | |
| A phone costs $240. You pay it off in 6 equal months. What is the monthly cost? | 41 | smallerStep | What is 24 divided by 6? | |
| A phone costs $240. You pay it off in 6 equal months. What is the monthly cost? | 400 | replay | Let's watch the scene again. See how many groups of 6 fit into 240! | |
| The monthly phone cost is $40, and post costs $5 each month. What do you pay each month? | 46 | hint | Woof! Close, but not quite right. Try counting your phone cost and post cost together again very carefully! | |
| The monthly phone cost is $40, and post costs $5 each month. What do you pay each month? | 46 | smallerStep | Let's try a smaller one first! What is 10 plus 5? | |
| The monthly phone cost is $40, and post costs $5 each month. What do you pay each month? | 450 | hint | Woof! Your answer is way too big. Try adding 40 and 5 together without extra zeros! | |
| What is 7 times 6? | 43 | hint | You are very close! Try counting your groups of six again carefully. | |
| What is 7 times 6? | 43 | smallerStep | What is 7 plus 7? | |
| What is 7 times 6? | 420 | smallerStep | What is 7 times 5? | |
| What is 42 plus 9? | 52 | hint | So close! Check your addition again to find the right sum. | |
| What is 42 plus 9? | 52 | smallerStep | What is 2 plus 9? | |
| What is 42 plus 9? | 510 | hint | Oops, 510 is too big! Let's add 2 and 9 first, then put the tens back. | |
| Tom is 9. His sister is 2 times as old. How old is his sister? | 19 | hint | Woof! So close, but 19 is not quite right. Try counting 9 two times again! | |
| Tom is 9. His sister is 2 times as old. How old is his sister? | 19 | smallerStep | What is 2 times 2 years? | |
| Tom is 9. His sister is 2 times as old. How old is his sister? | 180 | smallerStep | What is 2 times 1 year? | |
| His sister is 18 and his mum is 20 years older. How old is his mum? | 39 | hint | Woof! So close! You are just one year off. Try counting again carefully. | |
| His sister is 18 and his mum is 20 years older. How old is his mum? | 39 | backup | You are only 1 away. Count again. Add 20 to the sister's age | |
| His sister is 18 and his mum is 20 years older. How old is his mum? | 380 | hint | Woof! That number is much too big. Try adding the sister's age and 20 again. | |
| 6 boxes hold 24 cans each. How many cans are there in total? | 145 | hint | Woof! You are super close. Check your math again to find the exact total! | |
| 6 boxes hold 24 cans each. How many cans are there in total? | 145 | smallerStep | What is 6 times 20? | |
| 6 boxes hold 24 cans each. How many cans are there in total? | 1440 | hint | Woof! That number is much too big. Try multiplying 6 by 24 again carefully! | |
| 144 cans are packed on 9 shelves equally. How many cans are on each shelf? | 17 | hint | So close! Check your dividing again to get the right number of cans on each shelf. | |
| 144 cans are packed on 9 shelves equally. How many cans are on each shelf? | 17 | smallerStep | What is 90 divided by 9? | |
| 144 cans are packed on 9 shelves equally. How many cans are on each shelf? | 160 | smallerStep | What is 9 times 10? | |
| Jane scores 4 points in round one and 8 points in round two. How many points does she score in total? | 13 | hint | So close! Check your counting again to find the total points. | |
| Jane scores 4 points in round one and 8 points in round two. How many points does she score in total? | 13 | backup | You are only 1 away. Count again. Combine the first two values. | |
| Jane scores 4 points in round one and 8 points in round two. How many points does she score in total? | 120 | smallerStep | What is 1 plus 2? | |
| Jane has 12 points and scores 9 more points in round three. How many points does she have now? | 22 | hint | You are super close! Let's count Jane's points again carefully. | |
| Jane has 12 points and scores 9 more points in round three. How many points does she have now? | 22 | smallerStep | What is 10 plus 9? | |
| Jane has 12 points and scores 9 more points in round three. How many points does she have now? | 210 | hint | You added an extra zero by mistake! Let's add Jane's 12 points and 9 points again carefully. | |
| Jane shares her 21 total points equally among 3 rounds. How many points are in each round? | 8 | hint | So close! Remember, Jane shares 21 points into 3 rounds. Try counting again! | |
| Jane shares her 21 total points equally among 3 rounds. How many points are in each round? | 8 | smallerStep | What is 18 divided by 3? | |
| Jane shares her 21 total points equally among 3 rounds. How many points are in each round? | 70 | replay | Let's watch the scene again. See how the piles grow so huge? Try sharing 21 points into 3 rounds carefully! | |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | 3.5 | hint | So close! Check your minutes again. How many minutes make one hour? | |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | 3.5 | smallerStep | How many hours are in 120 minutes if 60 minutes make an hour? | |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | 25 | smallerStep | Let's divide 150 by 10 to start. | |
| A jacket costs 45 pounds. What is it divided into 100 parts? | 1.45 | hint | Woof! You are just one away. Think about moving the decimal point two places when dividing by one hundred! | |
| A jacket costs 45 pounds. What is it divided into 100 parts? | 1.45 | smallerStep | What is 45 divided by 10? | |
| A jacket costs 45 pounds. What is it divided into 100 parts? | 4.5 | smallerStep | What is 45 shared among 10? | |
| The 1 percent amount is 0.45 pounds. What is it multiplied by 40? | 19 | hint | So close! Watch the scene carefully to see where it lands. | |
| The 1 percent amount is 0.45 pounds. What is it multiplied by 40? | 19 | smallerStep | What is 40 times 0.4? | |
| The 1 percent amount is 0.45 pounds. What is it multiplied by 40? | 180 | hint | Check your decimal place! What is 4 times 4.5? | |
| A jacket costs 45 pounds and the discount is 18 pounds. What do you take away? | 28 | hint | Woof! So close! Look at the scene again and count carefully. You can do it! | |
| A jacket costs 45 pounds and the discount is 18 pounds. What do you take away? | 28 | smallerStep | What is 10 minus 5? | |
| A jacket costs 45 pounds and the discount is 18 pounds. What do you take away? | 270 | hint | Woof! That number is ten times too big. Try taking away just 18 from 45 again! | |
| Omar scores 7 and 12 points. What is the sum of these two scores? | 20 | hint | You are just one point off! Check your addition again to find the true sum. | |
| Omar scores 7 and 12 points. What is the sum of these two scores? | 20 | smallerStep | What is 5 plus 10? | |
| Omar scores 7 and 12 points. What is the sum of these two scores? | 190 | hint | That is much too big! Try adding just 7 and 12 together carefully. | |
| The sum of the first two scores is 19. Omar scores 5 points in the third game. What is the total score? | 25 | hint | So close! Check your addition of 19 and 5 again to find the total. | |
| The sum of the first two scores is 19. Omar scores 5 points in the third game. What is the total score? | 25 | smallerStep | Let's add 10 and 5 first. What is 10 plus 5? | |
| The sum of the first two scores is 19. Omar scores 5 points in the third game. What is the total score? | 240 | hint | Careful! Your answer is much too big. Try adding 19 and 5 again without adding an extra zero. | |
| The total score for the three games is 24. What is the average score for 3 games? | 9 | hint | So close! Remember, you are sharing the 24 points equally among the 3 games. Try dividing! | |
| The total score for the three games is 24. What is the average score for 3 games? | 9 | smallerStep | Let's share 6 points into 3 equal groups. What do you get? | |
| The total score for the three games is 24. What is the average score for 3 games? | 80 | smallerStep | What is 6 divided by 3? | |
| A farmer has 63 sheep split into 7 equal groups. How many sheep are in each group? | 10 | hint | Woof! Close, but not quite right. Try sharing the 63 sheep into 7 equal groups again to see how many fit. | |
| A farmer has 63 sheep split into 7 equal groups. How many sheep are in each group? | 10 | smallerStep | What is 7 times 8? | |
| A farmer has 63 sheep split into 7 equal groups. How many sheep are in each group? | 90 | smallerStep | What is 7 times 7? | |
| Each group has 9 sheep. Two of these groups are taken. How many sheep are taken? | 19 | hint | Woof! You are off by one. Try counting those sheep again carefully! | |
| Each group has 9 sheep. Two of these groups are taken. How many sheep are taken? | 19 | smallerStep | What is 2 groups of 1 sheep? | |
| Each group has 9 sheep. Two of these groups are taken. How many sheep are taken? | 180 | hint | Woof! 180 is way too big. Let's add 9 two times to find the total sheep! | |
| A baker makes 45 loaves and sells 38. How many are left each day? | 8 | hint | Woof! You are super close. Check your counting again and try once more! | |
| A baker makes 45 loaves and sells 38. How many are left each day? | 8 | smallerStep | What is 10 minus 5? | |
| A baker makes 45 loaves and sells 38. How many are left each day? | 70 | smallerStep | What is 5 minus 3? | |
| The baker has 7 loaves left each day. How many loaves are left over after 5 days? | 36 | hint | You are super close! Watch the scene again and check your counting. | |
| The baker has 7 loaves left each day. How many loaves are left over after 5 days? | 36 | smallerStep | What is 7 plus 7? | |
| The baker has 7 loaves left each day. How many loaves are left over after 5 days? | 350 | smallerStep | Let's start smaller. What is 7 times 1? | |
| How many packs of 8 pens are in 40 pens? | 6 | hint | Close! Check how many pens are in six packs to see if it matches 40. | |
| How many packs of 8 pens are in 40 pens? | 6 | smallerStep | What is 16 divided by 8? | |
| How many packs of 8 pens are in 40 pens? | 50 | smallerStep | What is 24 divided by 8? | |
| What is 5 packs multiplied by 6 pounds? | 31 | hint | So close! Look at the packs and pounds again. How many pounds are in 5 packs of 6? | |
| What is 5 packs multiplied by 6 pounds? | 31 | smallerStep | What is 5 times 2 pounds? | |
| What is 5 packs multiplied by 6 pounds? | 300 | smallerStep | What is 5 times 1 pound? | |
| There are 3 metres of ribbon and 100 cm in each metre. How many cm are there? | 301 | hint | So close! Watch the scene again and check your count carefully. | |
| There are 3 metres of ribbon and 100 cm in each metre. How many cm are there? | 301 | smallerStep | What is 3 groups of 10? | |
| There are 3 metres of ribbon and 100 cm in each metre. How many cm are there? | 3000 | smallerStep | What is 3 times 10? | |
| Ella has 300 cm of ribbon and cuts off 85 cm. How many cm are left? | 216 | hint | So close! You are off by just one. Try counting again carefully. | |
| Ella has 300 cm of ribbon and cuts off 85 cm. How many cm are left? | 216 | smallerStep | Let's try a smaller part first. What is 300 minus 80? | |
| Ella has 300 cm of ribbon and cuts off 85 cm. How many cm are left? | 2150 | hint | That number is way too big! When Ella cuts off ribbon, the length gets smaller. Try subtracting carefully. | |
| There are 9 tables with 6 chairs each. How many chairs are there in total? | 55 | hint | You are so close! Count all the chairs again. | |
| There are 9 tables with 6 chairs each. How many chairs are there in total? | 55 | smallerStep | What is 9 times 5 chairs? | |
| There are 9 tables with 6 chairs each. How many chairs are there in total? | 540 | hint | 55 was much closer! Let's multiply 9 tables by 6 chairs again without adding an extra zero. | |
| There are 54 total chairs and 47 people sit down. How many chairs are empty? | 8 | hint | So close! Watch the scene again. If you take away the 47 people from the 54 chairs, how many are left? | |
| There are 54 total chairs and 47 people sit down. How many chairs are empty? | 8 | smallerStep | Let's try a smaller number first! What is 50 minus 47? | |
| There are 54 total chairs and 47 people sit down. How many chairs are empty? | 70 | hint | Oops, that number is too big! Subtract the 47 people from the 54 chairs to find how many are empty. | |
| A cook has 2 bags of 900 g. How much flour does she have in total? | 1801 | hint | So close! Check your addition again to find the exact total. | |
| A cook has 2 bags of 900 g. How much flour does she have in total? | 1801 | smallerStep | What is 1 bag of 900 g? | |
| A cook has 2 bags of 900 g. How much flour does she have in total? | 18000 | smallerStep | What is 2 times 9? | |
| She has 1800 g of flour and 250 g of flour for one cake. How many whole cakes can she make? | 8 | hint | Not quite! You are a bit short on flour for 8 cakes. Check your division again! | |
| She has 1800 g of flour and 250 g of flour for one cake. How many whole cakes can she make? | 8 | smallerStep | What is 18 divided by 2? Let's check 18 and 2. | |
| She has 1800 g of flour and 250 g of flour for one cake. How many whole cakes can she make? | 70 | smallerStep | What is 180 divided by 25? | |
| He works 6 hours on Saturday and 4 hours on Sunday. How many hours did he work in total? | 11 | hint | Not quite! Check your addition again to find the total hours worked. | |
| He works 6 hours on Saturday and 4 hours on Sunday. How many hours did he work in total? | 11 | smallerStep | What is 6 plus 3? | |
| He works 6 hours on Saturday and 4 hours on Sunday. How many hours did he work in total? | 100 | smallerStep | What is 6 plus 1? | |
| Raj earns 12 pounds an hour. He works 10 hours in total. How much does he earn? | 121 | hint | So close! Check your adding again. Try working out 12 times 10. | |
| Raj earns 12 pounds an hour. He works 10 hours in total. How much does he earn? | 121 | smallerStep | What is 10 times 1? | |
| Raj earns 12 pounds an hour. He works 10 hours in total. How much does he earn? | 1200 | smallerStep | What is 12 times 1? | |
| What is 90 litres divided by 3? | 31 | hint | So close! Let's check your counting. What is 90 split into 3 equal groups? | |
| What is 90 litres divided by 3? | 31 | smallerStep | Let's try a smaller one first! What is 9 divided by 3? | |
| What is 90 litres divided by 3? | 300 | hint | That number is way too big! Think about splitting 9 tens into 3 groups. How many tens in each group? | |
| How many more litres are needed if it holds 90 and has 30? | 61 | hint | So close! Check your count again carefully. How many more do you need? | |
| How many more litres are needed if it holds 90 and has 30? | 61 | backup | You are only 1 away. Count again. Subtract the current amount from the total capacity. | |
| How many more litres are needed if it holds 90 and has 30? | 600 | hint | Check your numbers! Try taking 30 away from 90 to find how many more you need. | |
| n is 5. What is 4 times 5? | 21 | hint | So close! Count by fives four times to find the right total. | |
| n is 5. What is 4 times 5? | 21 | smallerStep | What is 4 times 4? | |
| n is 5. What is 4 times 5? | 200 | hint | That number is way too big! Try adding 5 four times instead. | |
| The product is 20. What is 20 plus 1? | 22 | hint | So close! Let's check your counting again to find the right number. | |
| The product is 20. What is 20 plus 1? | 22 | smallerStep | What is 10 plus 1? Let's count up one more step to find it. | |
| The product is 20. What is 20 plus 1? | 210 | hint | That number is way too big! Try adding just one more to twenty. | |
| Solve 2x + 3 = 11 | 5 | hint | Close! Remember to take 3 off both sides first to balance the scale. | |
| Solve 2x + 3 = 11 | 5 | smallerStep | What is 11 minus 3? | |
| Solve 2x + 3 = 11 | 40 | smallerStep | Subtract 3 from 11 first. What do you get? | |
| What is y when 10 - 2y = 4? | 4 | hint | So close! Let's check the scene again. What happens if you add 2y to both sides first? | |
| What is y when 10 - 2y = 4? | 4 | replay | You got 4 again! Watch the scene at half speed to see how the two sides do not match when y is 4. | |
| What is y when 10 - 2y = 4? | 30 | hint | 30 is way too big! Let's check the scene again. What happens if you add 2y to both sides first? | |
| 3(n + 2) = 21. Find n. | 6 | hint | You are very close! Try checking your math again. Remember to multiply the 3 by everything inside the brackets first. | |
| 3(n + 2) = 21. Find n. | 6 | smallerStep | What is 21 subtract 6? | |
| 3(n + 2) = 21. Find n. | 50 | smallerStep | What is 21 minus 6? | |
| Solve 5x − 7 = 2x + 8 | 6 | hint | So close! Remember to take 2x off both sides first to balance the scale. Try again! | |
| Solve 5x − 7 = 2x + 8 | 6 | backup | Take 2x off both sides first. | |
| Solve 5x − 7 = 2x + 8 | 50 | replay | Watch the scene. See how the sides don't match? Take 2x off both sides first to balance the scale! | |
| Find the value of m if m/4 + 1 = 6. | 21 | backup | Take 1 off both sides first. | |
| Find the value of m if m/4 + 1 = 6. | 21 | smallerStep | What is 6 take away 1? | |
| Find the value of m if m/4 + 1 = 6. | 200 | replay | Let's watch the scene again to see how heavy 200 makes that left side. | |
| Solve x + 9 = 4 | -4 | hint | So close! Check the scene again. Remember to take 9 off both sides. What do you get? | |
| Solve x + 9 = 4 | -4 | hint | You guessed -4 twice. Try taking 9 off both sides of the scale first. What number is left? | |
| Solve x + 9 = 4 | -50 | hint | That number is way too small! Let's take 9 off both sides of the scale first. What do you get? | |
| I think of a number, double it and add 3. I get 11. What is my number? | 5 | hint | Not quite! Try checking your math again. What number can you double and add 3 to, to get 11? | |
| I think of a number, double it and add 3. I get 11. What is my number? | 5 | smallerStep | What is 11 minus 3? | |
| I think of a number, double it and add 3. I get 11. What is my number? | 40 | smallerStep | What is 11 take away 3? | |
| I think of a number. I multiply it by 5 and take away 4. The answer is 31. What is the number? | 8 | hint | Not quite! Add 4 to both sides of the scale first to keep it balanced. | |
| I think of a number. I multiply it by 5 and take away 4. The answer is 31. What is the number? | 8 | smallerStep | What is 31 plus 4? | |
| I think of a number. I multiply it by 5 and take away 4. The answer is 31. What is the number? | 70 | replay | That number is much too big. Watch the scene to see why the sides don't balance! | |
| A number divided by 3 is 9. What is the number? | 28 | hint | So close! Remember, x is divided by 3. What is the opposite of dividing by 3? | |
| A number divided by 3 is 9. What is the number? | 28 | replay | Watch the scene again. The sides do not balance! What is the opposite of dividing by 3? | |
| A number divided by 3 is 9. What is the number? | 270 | replay | That number is way too big! Watch the scene to see the scale tilt, then think about how to undo dividing by 3. | |
| Sam solves the equation 7k = 63 for homework. What should he get for k? | 10 | hint | That's very close! Remember, 7k means 7 times k. What number multiplied by 7 gives 63? | |
| Sam solves the equation 7k = 63 for homework. What should he get for k? | 10 | replay | Let's watch the scene again. Notice how the left side is heavier than the right when k is 10. Can you adjust it? | |
| Sam solves the equation 7k = 63 for homework. What should he get for k? | 90 | replay | Let's watch the scene again. Notice how the left side is much heavier than the right when k is 90. Can you adjust it? | |
| The sum of a number and 17 is 40. What is the number? | 24 | hint | So close! Let's check the scene again. Can you take 17 off both sides of the balance first? | |
| The sum of a number and 17 is 40. What is the number? | 24 | hint | You tried 24 twice! Let's take 17 off both sides of the balance first. What do you get? | |
| The sum of a number and 17 is 40. What is the number? | 230 | replay | Look at the scene! 230 makes the left side way too heavy. Can you take 17 off both sides instead? | |
| Four times a number is 6 more than the number itself. What is the number? | 3 | hint | So close! Watch the balance scale in the scene. Try taking n off both sides first to balance it out. | |
| Four times a number is 6 more than the number itself. What is the number? | 3 | hint | You tried 3 twice, but the scale isn't balanced yet. Try taking n off both sides first! | |
| Four times a number is 6 more than the number itself. What is the number? | 20 | replay | Watch the scene again to see the scales don't match. Try taking n off both sides first! | |
| In the equation 4b - 5 = 19, what does b stand for? | 7 | hint | Woof! That's not quite right. Look closely at the scale. Try adding 5 to both sides first! | |
| In the equation 4b - 5 = 19, what does b stand for? | 7 | smallerStep | What is 19 plus 5? | |
| In the equation 4b - 5 = 19, what does b stand for? | 60 | replay | Woof! Look at the scene. The left scale is way too heavy! Try adding 5 to both sides first. | |
| Look at this: 6p + 1 = 2p + 21. Work out p please, I have no idea how to start | 6 | hint | Your answer is very close! Try taking 2p off both sides first to get all the letters together. | |
| Look at this: 6p + 1 = 2p + 21. Work out p please, I have no idea how to start | 6 | hint | So close! Remember to take 2p off both sides first to bring the letters together. | |
| Look at this: 6p + 1 = 2p + 21. Work out p please, I have no idea how to start | 50 | replay | Let's watch the scene again. See how taking 2p off both sides helps balance the scale? | |

## Scenes, for a person to mark

| Question | Picture | Emoji | Too small | Right | Too big | Hint | Suits? |
|---|---|---|---|---|---|---|---|
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | fill | 👨‍🍳 🍞 | You are {gap} rolls short. | The baker makes some rolls. | You are {gap} rolls over. | Add the rolls made in the morning and afternoon. | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | fill | 🚌 🧒 | You are {gap} people short. | People on the bus | You are {gap} people over. | Add the people who get on to the people already on the bus. | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | line | 🚶‍♀️ 🚶‍♀️ | It stops {gap} metres too soon. | Mia walks to the shop. | It goes {gap} metres too far. | Add the distance to the shop and the distance to the park. | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | fill | 💧 💧 | You are {gap} litres short. | Water is poured into the jug. | You are {gap} litres over. | Add the volume poured in to the starting amount. | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | fill | 🍎 🍎 | You are {gap} apples short. | There are more apples. | You are {gap} apples over. | Add the two quantities together to find the total. | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | fill | 📚 📚 | You are {gap} books short. | There are remaining books left in the library | You are {gap} books over. | Subtract the number of books on loan from the total number of books. | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | line | 🪜 🌳 | It stops {gap} metres too soon. | The house needs to reach the tree top. | It goes {gap} metres too far. | Subtract the height of the house from the height of the tree. | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | line | 🚴 🚴 | It stops {gap} km too soon. | The cyclist has ridden some distance. | It goes {gap} km too far. | Subtract the distance already ridden from the total distance. | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | fill | 👤 ⭐ | You are {gap} stickers short. | You started with some stickers. | You are {gap} stickers over. | Subtract the number of stickers given away from the total number of stickers you started with. | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | fill | 💧 💧 | You are {gap} litres short. | The tank can hold a certain amount. | You are {gap} litres over. | Subtract the current amount from the total capacity to find the missing amount. | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | fill | ✏️ ✏️ | You are {gap} pencils short. | Total pencils in boxes | You are {gap} pencils over. | Multiply the number of pencils in one box by the number of boxes. | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | line | 🏊 🏊 | It stops {gap} lengths too soon. | Total lengths swum | It goes {gap} lengths too far. | Multiply the daily lengths by the number of days | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | fill | 🎫 🎫 | You are {gap} pounds short. | The total cost is correct. | You are {gap} pounds over. | Multiply the number of tickets by the cost of one ticket. | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | line | 🐌 🐌 | It stops {gap} metres too soon. | The snail moves several metres every hour. | It goes {gap} metres too far. | Multiply the distance moved in one hour by the number of hours. | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | fill | 🧒 🪑 | You are {gap} chairs short. | Every single row has chairs. | You are {gap} chairs over. | Multiply the number of rows by the number of chairs in each row. | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | fill | 🚐 🧒 | {gap} children need minibuses. | Each minibus carries some children. | There is room for {gap} more children. | Divide the total number of children by the capacity of one minibus. | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | line | ✂️ 🎀 | It stops {gap} pieces too soon. | Cut pieces until you reach the end of the ribbon. | It goes {gap} pieces too far. | Divide the total length of the ribbon by the length of each piece. | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | share | 🍇 🍇 | {gap} grapes left | Total grapes shared equally | You need {gap} more grapes for that. | Divide the total grapes by the number of friends | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | line | 🚶 🪨 | It stops {gap} metres too soon. | The river width. | It goes {gap} metres too far. | Divide the total width by the width each stone covers. | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | fill | 🧑‍🌾 🥕 | {gap} bags are left over. | Each bag holds several carrots. | You need {gap} more bags for that. | Divide the total number of carrots by the size of each bag. | |
| Sam buys 3 pens at 2 pounds each. How much do the pens cost? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply the number of pens by the price per pen. | |
| The pens cost 6 pounds and the book costs 7 pounds. How much does Sam spend in total? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Add the cost of the book to the total cost of the pens. | |
| There are 5 boxes of 12 eggs. How many eggs are there in total? | fill | 🥚 🥚 | You are {gap} eggs short. | That is exactly right. | You are {gap} eggs over. | Multiply the number of boxes by the eggs per box | |
| There are 60 eggs and 8 eggs break. How many eggs are left? | fill | 🥚 🥚 | You are {gap} eggs short. | That is exactly right. | You are {gap} eggs over. | Subtract the broken eggs from the total | |
| A shirt costs 40 pounds. It is reduced by 10 pounds. What is the new price? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Subtract the reduction from the original price | |
| A shirt costs 30 pounds. You buy 2 of them. What do you pay? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply the new price by the number of shirts | |
| A train goes 80 km in the first hour and 65 km in the second. How far does it go in total for these two hours? | line | 🛤️ 🛤️ | It stops {gap} km too soon. | That is exactly right. | It goes {gap} km too far. | Add the distance of the first hour and second hour together. | |
| The train goes 145 km in the first two hours and 90 km in the third hour. How far does it go in total? | line | 🛤️ 🛤️ | It stops {gap} km too soon. | That is exactly right. | It goes {gap} km too far. | Add the distance covered so far to the distance of the third hour. | |
| Lena reads 20 pages a day for 6 days. How many pages does she read in total? | fill | 📖 📖 | You are {gap} pages short. | That is exactly right. | You are {gap} pages over. | Multiply the pages read per day by the number of days. | |
| The book has 200 pages and she read 120 pages. How many pages are left? | fill | 📖 📖 | You are {gap} pages short. | That is exactly right. | You are {gap} pages over. | Subtract the total pages read from the book's total pages. | |
| A garden is 8 metres long and 5 metres wide. What is the total when you add them? | fill | 👷 🧱 | You are {gap} m short. | That is exactly right. | You are {gap} m over. | Add the length and width together. | |
| The sum is 13. What is this value multiplied by 2? | fill | 👷 🧱 | You are {gap} m short. | That is exactly right. | You are {gap} m over. | Multiply the sum of length and width by 2. | |
| 4 friends share a bill of 60 pounds. How much does each friend pay for the bill? | share | 💷 💷 | {gap} pounds are left over. | That is exactly right. | You need {gap} more pounds for that. | Divide the bill by the number of friends. | |
| The bill per friend is 15 pounds and each adds a 3 pound tip. What is the total paid per friend? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Add the tip to the bill amount per friend. | |
| You buy 4 games at 15 pounds each. What is the total cost? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply the number of games by the price of each game. | |
| You have 100 pounds. You spend 60 pounds. How much money is left? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Subtract the total cost from the starting amount of money. | |
| A class has 13 girls and 15 boys. How many children are there in total? | fill | 🧒 🧒 | You are {gap} children short. | That is exactly right. | You are {gap} children over. | Add the girls and boys to find the total class size. | |
| The class has 28 children and they get into teams of 4. How many teams are there? | fill | 🧒 🏆 | {gap} children are left over. | That is exactly right. | There is room for {gap} more children. | Divide the total number of children by the team size, rounding up so everyone is in a team. | |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. What is the net filling rate? | line | 💧 💧 | It stops {gap} litres/minute too soon. | That is exactly right. | It goes {gap} litres/minute too far. | Find the net filling rate by subtracting the leak rate from the tap rate. | |
| The net filling rate is 7 litres a minute. How much water is there after 5 minutes? | line | 💧 💧 | It stops {gap} litres too soon. | That is exactly right. | It goes {gap} litres too far. | Multiply the net rate by the time in minutes. | |
| A coat costs 80 pounds. What is that divided by 100? | line | 💷 💷 | It stops {gap} pounds too soon. | That is exactly right. | It goes {gap} pounds too far. | Divide by 100 to find 1% | |
| One percent of the coat is 0.8 pounds. What is that multiplied by 25? | line | 💷 💷 | It stops {gap} pounds too soon. | That is exactly right. | It goes {gap} pounds too far. | Multiply by 25 to find 25% | |
| The coat costs 80 pounds and the discount is 20 pounds. How much is left? | line | 💷 💷 | It stops {gap} pounds too soon. | That is exactly right. | It goes {gap} pounds too far. | Subtract the discount from the original price | |
| Dad buys 4 packs of 6 rolls. How many rolls is that? | fill | 🍞 🍞 | You are {gap} rolls short. | That is exactly right. | You are {gap} rolls over. | Multiply the number of packs by the rolls per pack. | |
| Dad buys 3 packs of 8 rolls. How many rolls is that? | fill | 🍞 🍞 | You are {gap} rolls short. | That is exactly right. | You are {gap} rolls over. | Multiply the number of packs by the rolls per pack. | |
| There are 24 rolls and 24 rolls. How many rolls is that? | fill | 🍞 🍞 | You are {gap} rolls short. | That is exactly right. | You are {gap} rolls over. | Add the two totals together. | |
| A school trip has 52 children and 6 adults. How many people are on the trip? | fill | 🚌 🧒 | You are {gap} people short. | That is exactly right. | You are {gap} people over. | Add the children and adults together. | |
| There are 58 people. Each minibus seats 16. How many minibuses are needed? | fill | 🚌 🚐 | {gap} people are left over. | That is exactly right. | There is room for {gap} more people. | Divide the total number of people by the number of seats per minibus, rounding up. | |
| Ben saves 5 pounds a week for 6 weeks. How much does he have? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply weekly savings by the number of weeks | |
| Ben had 30 pounds and spends 12 pounds. How much does he have? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Subtract the money spent from the total saved | |
| Ben had 18 pounds and his gran gives him 8 pounds. How much does he have? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Add the money given by his gran | |
| There are 7 days in a week. How many days are in 2 weeks? | line | 📅 📅 | It stops {gap} days too soon. | That is exactly right. | It goes {gap} days too far. | Convert weeks to days | |
| Zoe runs 3 km every day. How far does she run in 14 days? | line | 🏃 🏃 | It stops {gap} km too soon. | That is exactly right. | It goes {gap} km too far. | Multiply daily distance by total days | |
| If you split 24 cupcakes into 4 equal groups, how many are in each? | fill | 🧁 🧁 | {gap} cupcakes are left over. | That is exactly right. | You need {gap} more cupcakes for that. | Divide 24 by the denominator 4 to find one quarter. | |
| If 3 groups each have 6 cupcakes, how many are there in total? | fill | 🧁 🧁 | You are {gap} cupcakes short. | That is exactly right. | You are {gap} cupcakes over. | Multiply the one-quarter amount by the numerator 3. | |
| If you take 18 iced cupcakes away from 24 cupcakes, how many are left? | fill | 🧁 🧁 | You are {gap} cupcakes short. | That is exactly right. | You are {gap} cupcakes over. | Subtract the iced cupcakes from the total number of cupcakes. | |
| A cake is cut into 12 slices. You eat a third of it, which is divided by 3. How many slices do you eat? | share | 🍰 🍰 | {gap} slices are left over. | That is exactly right. | You need {gap} more slices for that. | Divide the total slices by 3. | |
| You eat 4 slices and your sister eats 2 slices. How many slices are eaten in total? | fill | 🍰 🍰 | You are {gap} slices short. | That is exactly right. | You are {gap} slices over. | Add the slices your sister eats. | |
| A cake has 12 slices and 6 slices are eaten. How many slices are left? | fill | 🍰 🍰 | You are {gap} slices short. | That is exactly right. | You are {gap} slices over. | Subtract the eaten slices from the total. | |
| If 32 books are shared equally among 4 shelves, how many books go on each shelf? | fill | 📚 📚 | {gap} books are left over. | That is exactly right. | You need {gap} more books for that. | Share 32 into 4 equal groups. | |
| If each shelf holds 8 books, how many books are on 3 shelves? | fill | 📚 📚 | You are {gap} number short. | That is exactly right. | You are {gap} number over. | Combine 3 groups of 8. | |
| If you split 200 children into 100 equal groups, how many in each? | fill | 🧒 🧒 | {gap} children are left over. | That is exactly right. | You need {gap} more children for that. | Divide by 100 to find one percent | |
| If you take 2 children for each of the 15 percent, how many in total? | fill | 🧒 🧒 | You are {gap} children short. | That is exactly right. | You are {gap} children over. | Multiply by the percentage amount | |
| A phone costs $240. You pay it off in 6 equal months. What is the monthly cost? | fill | 📱 📱 | {gap} dollars are left over. | That is exactly right. | You need {gap} more dollars for that. | Divide the cost by the number of months | |
| The monthly phone cost is $40, and post costs $5 each month. What do you pay each month? | fill | 💵 💵 | You are {gap} dollars short. | That is exactly right. | You are {gap} dollars over. | Add the post cost to the monthly phone cost | |
| What is 7 times 6? | fill | 🟢 🟢 | {gap} items needed | That is exactly right. | You are {gap} items over. | Multiply 7 and 6. | |
| What is 42 plus 9? | fill | 🟢 🟢 | {gap} items needed | That is exactly right. | You are {gap} items over. | Add 9 to the product. | |
| Tom is 9. His sister is 2 times as old. How old is his sister? | fill | 🎂 🎂 | You are {gap} years short. | That is exactly right. | You are {gap} years over. | Multiply Tom's age by 2 | |
| His sister is 18 and his mum is 20 years older. How old is his mum? | fill | 👩 👩 | You are {gap} years short. | That is exactly right. | You are {gap} years over. | Add 20 to the sister's age | |
| 6 boxes hold 24 cans each. How many cans are there in total? | fill | 🥫 🥫 | You are {gap} cans short. | That is exactly right. | You are {gap} cans over. | Multiply the number of boxes by the cans per box to find the total cans. | |
| 144 cans are packed on 9 shelves equally. How many cans are on each shelf? | fill | 🥫 🥫 | {gap} cans are left over. | That is exactly right. | You need {gap} more cans for that. | Divide the total cans by the number of shelves to find cans per shelf. | |
| Jane scores 4 points in round one and 8 points in round two. How many points does she score in total? | fill | 🎯 🎯 | You are {gap} points short. | That is exactly right. | You are {gap} points over. | Combine the first two values. | |
| Jane has 12 points and scores 9 more points in round three. How many points does she have now? | fill | 🎯 🎯 | You are {gap} points short. | That is exactly right. | You are {gap} points over. | Add the final value to the total. | |
| Jane shares her 21 total points equally among 3 rounds. How many points are in each round? | fill | 🎯 🎯 | {gap} points are left over. | That is exactly right. | You need {gap} more points for that. | Divide the total by the number of rounds. | |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | fill | ⏳ ⏱️ | {gap} minutes are left over. | That is exactly right. | You need {gap} more minutes for that. | Divide the total minutes by the minutes in one hour. | |
| A jacket costs 45 pounds. What is it divided into 100 parts? | line | 💷 💷 | It stops {gap} pounds too soon. | That is exactly right. | It goes {gap} pounds too far. | Divide the total by 100 to find 1%. | |
| The 1 percent amount is 0.45 pounds. What is it multiplied by 40? | line | 💷 💷 | It stops {gap} percent too soon. | That is exactly right. | It goes {gap} percent too far. | Multiply the 1% amount by the discount percentage. | |
| A jacket costs 45 pounds and the discount is 18 pounds. What do you take away? | line | 💷 💷 | It stops {gap} pounds too soon. | That is exactly right. | It goes {gap} pounds too far. | Subtract the discount from the original price. | |
| Omar scores 7 and 12 points. What is the sum of these two scores? | fill | 🏆 🏆 | You are {gap} points short. | That is exactly right. | You are {gap} points over. | Add the first two scores together. | |
| The sum of the first two scores is 19. Omar scores 5 points in the third game. What is the total score? | fill | 🏆 🏆 | You are {gap} points short. | That is exactly right. | You are {gap} points over. | Add the third score to the total of the first two games. | |
| The total score for the three games is 24. What is the average score for 3 games? | fill | 🏆 🏆 | {gap} points are left over. | That is exactly right. | You need {gap} more points for that. | Divide the total score by the number of games. | |
| A farmer has 63 sheep split into 7 equal groups. How many sheep are in each group? | fill | 🐑 🐑 | {gap} sheep are left over. | That is exactly right. | You need {gap} more sheep for that. | Divide the total sheep by the fraction denominator. | |
| Each group has 9 sheep. Two of these groups are taken. How many sheep are taken? | fill | 🐑 🐑 | You are {gap} sheep short. | That is exactly right. | You are {gap} sheep over. | Multiply that result by the fraction numerator. | |
| A baker makes 45 loaves and sells 38. How many are left each day? | line | 🍞 🍞 | It stops {gap} loaves too soon. | That is exactly right. | It goes {gap} loaves too far. | Subtract the sold loaves from the made loaves to find the daily remainder. | |
| The baker has 7 loaves left each day. How many loaves are left over after 5 days? | line | 🍞 🍞 | It stops {gap} loaves too soon. | That is exactly right. | It goes {gap} loaves too far. | Multiply the daily remainder by the number of days. | |
| How many packs of 8 pens are in 40 pens? | fill | 📦 📦 | {gap} packs are needed | That is exactly right. | You need {gap} more packs for that. | Find how many packs are needed by dividing the total pens by pens per pack. | |
| What is 5 packs multiplied by 6 pounds? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply the number of packs by the cost per pack. | |
| There are 3 metres of ribbon and 100 cm in each metre. How many cm are there? | line | 📏 📏 | It stops {gap} cm too soon. | That is exactly right. | It goes {gap} cm too far. | Multiply the length in metres by 100 to convert to centimetres. | |
| Ella has 300 cm of ribbon and cuts off 85 cm. How many cm are left? | line | 📏 📏 | It stops {gap} cm too soon. | That is exactly right. | It goes {gap} cm too far. | Subtract the cut-off length from the total length in centimetres. | |
| There are 9 tables with 6 chairs each. How many chairs are there in total? | fill | 💷 💷 | You are {gap} chairs short. | That is exactly right. | You are {gap} chairs over. | Multiply the number of tables by the chairs per table. | |
| There are 54 total chairs and 47 people sit down. How many chairs are empty? | fill | 💷 💷 | There are {gap} empty chairs. | That is exactly right. | There are {gap} empty chairs. | Subtract the seated people from the total chairs. | |
| A cook has 2 bags of 900 g. How much flour does she have in total? | fill | 🛍️ 🛍️ | You are {gap} g short. | That is exactly right. | You are {gap} g over. | Multiply the number of bags by the weight of one bag. | |
| She has 1800 g of flour and 250 g of flour for one cake. How many whole cakes can she make? | fill | 🎂 🎂 | {gap} cakes are left over. | That is exactly right. | You need {gap} more cakes for that. | Divide the total flour by the flour needed for one cake, rounding down. | |
| He works 6 hours on Saturday and 4 hours on Sunday. How many hours did he work in total? | fill | ⏳ ⏳ | You are {gap} hours short. | That is exactly right. | You are {gap} hours over. | Add the hours worked on Saturday and Sunday. | |
| Raj earns 12 pounds an hour. He works 10 hours in total. How much does he earn? | fill | 💷 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply the total hours by the hourly rate. | |
| What is 90 litres divided by 3? | fill | 💧 💧 | The tank needs {gap} litres to be full. | That is exactly right. | You need {gap} more litres for that. | Find one third of the capacity by dividing by 3. | |
| How many more litres are needed if it holds 90 and has 30? | fill | 💧 💧 | You are {gap} litres short. | That is exactly right. | The tank needs {gap} more litres. | Subtract the current amount from the total capacity. | |
| n is 5. What is 4 times 5? | fill | 🏃 🔢 | You are {gap} none short. | That is exactly right. | You are {gap} none over. | Multiply 4 by 5 | |
| The product is 20. What is 20 plus 1? | fill | 🏃 🔢 | You are {gap} none short. | That is exactly right. | You are {gap} none over. | Add 1 to 20 | |
