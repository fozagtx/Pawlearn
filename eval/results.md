# Results

Run on 2026-12-25.

| Test | Score |
|---|---|
| Reading: scene agent | 59 of 59 |
| Reading: only the questions with 2 to 4 sums | 34 of 34 |
| Reading: word matcher | 19 of 59 |
| Rounding chosen correctly, where the question fixes it | 3 of 3 |
| Teaching: messages that give away the right answer | 0 of 294 |
| Teaching: messages from the backup tutor | 6 of 294 |

## Reading

| Question | Expected | Agent | Right |
|---|---|---|---|
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 36 add 28 | 36 add 28, round none | yes |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 17 add 8 | 17 add 8, round none | yes |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 450 add 320 | 450 add 320, round none | yes |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 1.5 add 0.7 | 1.5 add 0.7, round none | yes |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 12 add 19 | 12 add 19, round none | yes |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 340 subtract 85 | 340 subtract 85, round none | yes |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 14 subtract 9 | 14 subtract 9, round none | yes |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 72 subtract 47 | 72 subtract 47, round none | yes |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 50 subtract 18 | 50 subtract 18, round none | yes |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 200 subtract 135 | 200 subtract 135, round none | yes |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 24 multiply 6 | 24 multiply 6, round none | yes |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 15 multiply 7 | 15 multiply 7, round none | yes |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 9 multiply 13 | 13 multiply 9, round none | yes |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 4 multiply 8 | 8 multiply 4, round none | yes |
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
| A garden is 8 metres long and 5 metres wide. How long is the fence all the way around it? | parts, ending in 26 | 8 add 8, then 5 add 5, then 16 add 10 | yes |
| 4 friends share a bill of 60 pounds, then each adds a 3 pound tip. How much does each friend pay? | parts, ending in 18 | 60 divide 4, then 15 add 3 | yes |
| You have 100 pounds. You buy 4 games at 15 pounds each. How much money is left? | parts, ending in 40 | 4 multiply 15, then 100 subtract 60 | yes |
| A class has 13 girls and 15 boys. They get into teams of 4. How many teams are there? | parts, ending in 7 | 13 add 15, then 28 divide 4 | yes |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. How much water is there after 5 minutes? | parts, ending in 35 | 9 subtract 2, then 5 multiply 7 | yes |
| A coat costs 80 pounds. There is 25% off. What is the sale price? | parts, ending in 60 | 80 divide 100, then 25 multiply 0.8, then 80 subtract 20 | yes |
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
| 15% of 200 children have a cat. How many children have a cat? | parts, ending in 30 | 200 divide 100, then 15 multiply 2 | yes |
| A phone costs $240. You pay it off in 6 equal months, and post costs $5 each month. What do you pay each month? | parts, ending in 45 | 240 divide 6, then 40 add 5 | yes |
| Work out 7 x 6 + 9 | parts, ending in 51 | 7 multiply 6, then 42 add 9 | yes |
| Tom is 9. His sister is twice as old and his mum is 20 years older than his sister. How old is his mum? | parts, ending in 38 | 9 multiply 2, then 20 add 18 | yes |
| 6 boxes hold 24 cans each. The cans are packed on 9 shelves equally. How many cans are on each shelf? | parts, ending in 16 | 6 multiply 24, then 144 divide 9 | yes |
| The mean of 4, 8 and 9 is what? | parts, ending in 7 | 4 add 8, then 12 add 9, then 21 divide 3 | yes |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | 150 divide 60 | 150 divide 60, round none | yes |
| A jacket costs 45 pounds. The shop takes 40% off. What do you pay? | parts, ending in 27 | 45 divide 100, then 0.45 multiply 40, then 45 subtract 18 | yes |
| Omar scores 7, 12 and 5 points in three games. What is his average score? | parts, ending in 8 | 7 add 12, then 19 add 5, then 24 divide 3 | yes |
| A farmer has 63 sheep. Two sevenths of them are black. How many sheep are black? | parts, ending in 18 | 63 divide 7, then 9 multiply 2 | yes |
| Each day a baker makes 45 loaves and sells 38. How many loaves are left over after 5 days? | parts, ending in 35 | 45 subtract 38, then 5 multiply 7 | yes |
| A pack of 8 pens costs 6 pounds. How much do 40 pens cost? | parts, ending in 30 | 40 divide 8, then 6 multiply 5 | yes |
| Ella has 3 metres of ribbon and cuts off 85 cm. How many cm are left? | parts, ending in 215 | 3 multiply 100, then 300 subtract 85 | yes |
| There are 9 tables with 6 chairs each. 47 people sit down. How many chairs are empty? | parts, ending in 7 | 9 multiply 6, then 54 subtract 47 | yes |
| A cook uses 250 g of flour for one cake. She has 2 bags of 900 g. How many whole cakes can she make? | parts, ending in 7 | 2 multiply 900, then 1800 divide 250 | yes |
| Raj earns 12 pounds an hour. He works 6 hours on Saturday and 4 hours on Sunday. How much does he earn? | parts, ending in 120 | 6 add 4, then 12 multiply 10 | yes |
| A tank holds 90 litres and is one third full. How many more litres will fill it? | parts, ending in 60 | 90 divide 3, then 90 subtract 30 | yes |

## Teaching, for a person to mark

| Question | Typed | Tool | Message | Helps? |
|---|---|---|---|---|
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 65 | replay | Close! Let's watch the scene again to check your counting. | |
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 65 | smallerStep | Let's add a smaller part first. What is 36 plus 20 rolls? | |
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 640 | replay | That number is much too big! Let's watch the scene again to see how many rolls we have. | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 26 | hint | Close! You are off by just one person. Watch the scene again and count carefully. | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 26 | smallerStep | What is 17 plus 1? | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 250 | hint | That is way too big! We are adding 8 people to the 17 already on the bus, not multiplying. Try adding again! | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 771 | replay | Watch the scene again to check the last step. Count the final metres carefully! | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 771 | smallerStep | What is 40 metres plus 30 metres? | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 7700 | smallerStep | What is 45 plus 32? | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 3.2 | hint | Check your decimal addition again! You are close, but remember to line up the decimal points properly. | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 3.2 | smallerStep | What is 1 plus 1? | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 22 | smallerStep | What is 15 plus 7? | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 32 | hint | So close! Let's check your counting again and add 12 and 19. | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 32 | smallerStep | What is 12 plus 10? | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 310 | replay | That's way too big! Watch the scene again and count the total apples carefully. | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 256 | hint | Woof! You are super close. Check your counting on the last book! | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 256 | smallerStep | What is 10 minus 3 books? | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 2550 | replay | Woof! Watch the scene again. See how many books are taken away from the whole pile instead of adding extra. | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 6 | hint | You are very close! Watch the scene again and check how many extra steps the tree goes past the house. | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 6 | smallerStep | What is 10 take away 4? | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 50 | smallerStep | What is 10 minus 3? | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 26 | replay | Close! Watch the scene again to see how many km are left to ride. | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 26 | smallerStep | What is 70 minus 40? | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 250 | replay | Watch the scene again to see the correct number of km left to ride. | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 33 | hint | Woof! You are very close, but that isn't quite right. Try counting your stickers again! | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 33 | smallerStep | How many stickers are left if you start with 5 and give away 2? | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 320 | hint | Woof! That number is way too big. Try subtracting 18 from 50 carefully! | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 66 | hint | So close! Check your counting again to get the exact amount of water needed. | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 66 | smallerStep | How many more litres fit in a tank holding 20 if it has 13? | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 650 | replay | Watch the scene closely. It shows you went way over the top! Let's check how many litres fit in the tank again. | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 145 | hint | Woof! You are super close, just one pencil off. Check your counting in the scene and try again! | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 145 | smallerStep | How many pencils are in 2 boxes of 4? | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 1440 | hint | Woof! That number is way too big. Watch the scene again and check your addition! | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 106 | hint | Check your addition again! Watch the scene as the swimmer finishes their lengths. | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 106 | smallerStep | If a swimmer does 15 lengths in 1 day and 15 in another, how many lengths is that? | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 1050 | hint | Your answer is way too big. Try adding 15 for just 2 days first! | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 118 | hint | You are so close! Check your addition again to make sure you have the exact total. | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 118 | smallerStep | What is 12 times 9 pounds? | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 1170 | replay | Let's watch the scene again. Notice how many rows of tickets there are in total. | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 33 | hint | So close! Watch the snail go 4 metres each hour, then count again. | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 33 | smallerStep | What is 4 times 2? | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 320 | hint | Look at how many metres the snail crawls in just one hour, then try multiplying again. | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 199 | hint | So close! Check your last row of chairs again. | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 199 | smallerStep | How many chairs are in 2 rows of 18 chairs? | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 1980 | hint | That number is way too big! Did you accidentally add a zero at the end? Check your multiplication again. | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 7 | hint | You missed 2 kids! Watch the scene again to see how many minibuses we need for all of them. | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 7 | smallerStep | How many kids fit in 1 minibus? There are 14 kids in 1 bus. | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 80 | hint | That number is much too big. Try dividing 100 by 14 again, and remember to round up for the leftover kids! | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 8 | replay | You tried to use 8 pieces, but watch the scene—you need 6 more cm for that! Try again. | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 8 | smallerStep | How many 2 cm pieces fit in 6 cm? | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 70 | hint | That number is way too big! Check how many 12 cm pieces fit into 90 cm. | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 9 | hint | Not quite! You are very close. Check the scene again to see how many grapes are left over. | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 9 | smallerStep | If 18 grapes are shared equally by 6 friends, how many grapes does each friend get? | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 80 | smallerStep | If 12 grapes are shared equally by 6 friends, how many grapes does each friend get? | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 8 | hint | Close! Check how many times 5 goes into 35 in the scene. | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 8 | smallerStep | How many stones cover 10 metres if each stone covers 5 metres? | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 70 | replay | Watch the scene again to see how many stones actually cross the river! | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 14 | hint | Check your count of carrots again. How many groups of 10 are in 130? | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 14 | smallerStep | How many bags of 10 fit in 100 carrots? | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 130 | replay | That is way too many carrots! Watch the scene as we group them into bags of 10. | |
| How much do 3 pens cost at 2 pounds each? | 7 | hint | Close! Look at the scene again. Let's count the cost of 3 pens at 2 pounds each. | |
| How much do 3 pens cost at 2 pounds each? | 7 | smallerStep | What is 2 pounds plus 2 pounds? | |
| How much do 3 pens cost at 2 pounds each? | 60 | replay | That is way too big! Watch the scene to see the cost for 3 pens. | |
| How much does Sam spend in total with 6 pounds for pens and 7 pounds for the book? | 14 | hint | Close! Try adding 6 and 7 once more to find the total. | |
| How much does Sam spend in total with 6 pounds for pens and 7 pounds for the book? | 14 | smallerStep | What is 5 plus 7? | |
| How much does Sam spend in total with 6 pounds for pens and 7 pounds for the book? | 130 | backup | Your answer is ten times too big. Check your zeros. Add the cost of the book to the cost of the pens | |
| How many eggs are in 5 boxes of 12 eggs? | 61 | hint | So close! Check your math again to get the exact total of eggs in the boxes. | |
| How many eggs are in 5 boxes of 12 eggs? | 61 | smallerStep | How many eggs are in 2 boxes of 4 eggs? | |
| How many eggs are in 5 boxes of 12 eggs? | 600 | replay | Watch the scene again. Notice how many eggs fit in each box! | |
| How many are left from 60 eggs when 8 eggs break? | 53 | hint | Close, but not quite! Let's check how many eggs are left after 8 break. | |
| How many are left from 60 eggs when 8 eggs break? | 53 | smallerStep | What is 10 minus 2? | |
| How many are left from 60 eggs when 8 eggs break? | 520 | replay | Let's watch the scene again. Watch how many eggs are in the box before any break! | |
| A shirt costs 40 pounds. It is reduced by 10 pounds. What is the new price? | 31 | hint | So close! Check your count again. Can you try that subtraction once more? | |
| A shirt costs 40 pounds. It is reduced by 10 pounds. What is the new price? | 31 | smallerStep | What is 10 minus 9? | |
| A shirt costs 40 pounds. It is reduced by 10 pounds. What is the new price? | 300 | replay | Watch the scene closely! You added instead of taking away. Try subtracting 10 from 40 again. | |
| Each shirt costs 30 pounds. You buy 2 of them. What do you pay? | 61 | hint | You are so close! Check your addition again to find the total for two shirts. | |
| Each shirt costs 30 pounds. You buy 2 of them. What do you pay? | 61 | backup | You are only 1 away. Count again. Multiply the new price by the number of shirts | |
| Each shirt costs 30 pounds. You buy 2 of them. What do you pay? | 600 | replay | Watch the scene closely. It shows your number is much too big. Let's add 30 and 30 again! | |
| What is 80 km plus 65 km? | 146 | hint | You are very close! Try adding those numbers again to get the exact distance. | |
| What is 80 km plus 65 km? | 146 | smallerStep | What is 80 plus 5? | |
| What is 80 km plus 65 km? | 1450 | hint | That number is much too big. Try adding 80 and 65 carefully without adding an extra zero at the end! | |
| What is 145 km plus 90 km? | 236 | replay | Watch the scene closely. Count the steps again and try your add once more! | |
| What is 145 km plus 90 km? | 236 | smallerStep | What is 14 plus 9? | |
| What is 145 km plus 90 km? | 2350 | hint | You added an extra zero! Look at the place values and try adding them again. | |
| How many pages does Lena read in 6 days at 20 pages a day? | 121 | hint | So close! Count the pages again carefully. | |
| How many pages does Lena read in 6 days at 20 pages a day? | 121 | smallerStep | How many pages does Lena read in 5 days at 20 pages a day? | |
| How many pages does Lena read in 6 days at 20 pages a day? | 1200 | replay | That is much too big! Watch the scene again to see how many groups of 20 pages Lena reads. | |
| How many pages are left if 120 pages are read from the 200 pages? | 81 | hint | Woof! You are so close, just one page off! Try subtracting again. | |
| How many pages are left if 120 pages are read from the 200 pages? | 81 | smallerStep | What is 20 minus 12? | |
| How many pages are left if 120 pages are read from the 200 pages? | 800 | replay | Woof! Watch the scene as we take away 120 from 200. See how many are left? | |
| What is 8 meters added to 8 meters? | 17 | hint | You are just one meter off! Try counting those meters again carefully. | |
| What is 8 meters added to 8 meters? | 17 | smallerStep | What is 8 meters plus 1 meter? | |
| What is 8 meters added to 8 meters? | 160 | backup | Your answer is ten times too big. Check your zeros. Add both lengths together | |
| What is 5 meters added to 5 meters? | 11 | hint | So close! Count the meters again. What is 5 plus 5? | |
| What is 5 meters added to 5 meters? | 11 | smallerStep | What is 5 and 4 meters? | |
| What is 5 meters added to 5 meters? | 100 | hint | That is too big! Let's just add 5 and 5 together. | |
| What is 16 meters added to 10 meters? | 27 | hint | Close, but not quite! Double-check your counting on the number line to get the exact sum. | |
| What is 16 meters added to 10 meters? | 27 | smallerStep | What is 6 meters added to 2 meters? | |
| What is 16 meters added to 10 meters? | 260 | hint | That number is way too big! Try adding just the tens and ones columns carefully. | |
| How much is the bill when 4 friends share 60 pounds? | 16 | hint | Not quite! Look closely at how the 60 pounds are shared among 4 friends in the scene. Try again! | |
| How much is the bill when 4 friends share 60 pounds? | 16 | smallerStep | What is 12 divided by 4? | |
| How much is the bill when 4 friends share 60 pounds? | 150 | hint | That amount is too big! Remember, 60 pounds are shared equally among 4 friends. Try dividing again. | |
| How much does each pay when each adds a 3 pound tip to 15 pounds? | 19 | hint | Not quite! Check your addition again to find the correct total. | |
| How much does each pay when each adds a 3 pound tip to 15 pounds? | 19 | smallerStep | What is 10 pounds plus 3 pounds? | |
| How much does each pay when each adds a 3 pound tip to 15 pounds? | 180 | replay | Watch the scene again. See how much is added to the 15 pounds. | |
| What is the cost of 4 games at 15 pounds each? | 61 | hint | You are very close! Check your addition again to find the right cost. | |
| What is the cost of 4 games at 15 pounds each? | 61 | smallerStep | What is the cost of 2 games at 15 pounds each? | |
| What is the cost of 4 games at 15 pounds each? | 600 | replay | Let's watch the scene again to see how the numbers got so big! | |
| How much money is left after spending 60 pounds from 100 pounds? | 41 | hint | So close! You are just one pound off. Check your count and try taking away again. | |
| How much money is left after spending 60 pounds from 100 pounds? | 41 | smallerStep | How much is left when you take away 6 from 10 pounds? | |
| How much money is left after spending 60 pounds from 100 pounds? | 400 | replay | Oops, that is way too big! Watch the scene again to see how much we start with before spending. | |
| How many children are there in total with 13 girls and 15 boys? | 29 | hint | You are one child off! Count the girls and boys together again. | |
| How many children are there in total with 13 girls and 15 boys? | 29 | smallerStep | What is 10 plus 10? | |
| How many children are there in total with 13 girls and 15 boys? | 280 | replay | That number is way too big! Watch the scene again and look at how many groups of ten children join together. | |
| How many teams are there for 28 children when they get into teams of 4? | 8 | hint | Close! Look at the scene again to see how many children are left over. | |
| How many teams are there for 28 children when they get into teams of 4? | 8 | smallerStep | How many children are in 8 teams of 1? | |
| How many teams are there for 28 children when they get into teams of 4? | 70 | hint | That number is too big! Try sharing 20 children into teams of 4 first. | |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. What is the net rate? | 8 | hint | You are so close! The tap adds water while the leak takes some away. Try subtracting the leak rate from the fill rate. | |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. What is the net rate? | 8 | smallerStep | If a tap adds 9 litres and a leak loses 1 litre, what is the net rate? | |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. What is the net rate? | 70 | smallerStep | What is 10 minus 2? | |
| How much water is there after 5 minutes with a net rate of 7? | 36 | hint | So close! Check your last step and try again. | |
| How much water is there after 5 minutes with a net rate of 7? | 36 | smallerStep | What is 5 groups of 6? | |
| How much water is there after 5 minutes with a net rate of 7? | 350 | replay | Watch the scene again to see how much water fills up each minute. | |
| What is 80 pounds divided by 100? | 1.8 | hint | Not quite! Check your decimal places when you divide 80 by 100. Try again! | |
| What is 80 pounds divided by 100? | 1.8 | smallerStep | What is 80 divided by 10? | |
| What is 80 pounds divided by 100? | 8 | smallerStep | What is 80 shared among 10 parts? | |
| How much is 25 percent when 1% is 0.8 pounds? | 21 | hint | So close! Try multiplying 25 by 0.8 again carefully. | |
| How much is 25 percent when 1% is 0.8 pounds? | 21 | smallerStep | What is 5 times 0.8? | |
| How much is 25 percent when 1% is 0.8 pounds? | 200 | hint | Your number is ten times too big! Check your decimal point when you multiply by 25. | |
| What is 80 pounds minus 20 pounds? | 61 | hint | So close! Watch the scene again carefully and try taking away those 20 pounds once more. | |
| What is 80 pounds minus 20 pounds? | 61 | smallerStep | What is 8 pounds minus 2 pounds? | |
| What is 80 pounds minus 20 pounds? | 600 | hint | Our number got way too big! Take a careful look at the tens place when you subtract 20. | |
| Dad buys 4 packs of 6 rolls. How many rolls is that? | 25 | replay | So close! Watch the scene again to count the rolls carefully. | |
| Dad buys 4 packs of 6 rolls. How many rolls is that? | 25 | smallerStep | How many rolls are in 3 packs of 6? | |
| Dad buys 4 packs of 6 rolls. How many rolls is that? | 240 | smallerStep | How many rolls are in 2 packs of 6? | |
| Dad buys 3 packs of 8 rolls. How many rolls is that? | 25 | hint | So close! Check your counting in the scene. Try again! | |
| Dad buys 3 packs of 8 rolls. How many rolls is that? | 25 | smallerStep | How many rolls in 2 packs of 8? | |
| Dad buys 3 packs of 8 rolls. How many rolls is that? | 240 | hint | That is way too big! Try adding 8 three times to find the total rolls. | |
| Dad brings home 24 rolls from the first shop and 24 rolls from the second shop. How many rolls is that? | 49 | hint | So close! Count the rolls from both shops again. | |
| Dad brings home 24 rolls from the first shop and 24 rolls from the second shop. How many rolls is that? | 49 | smallerStep | Add 20 rolls and 20 rolls together. How many rolls is that? | |
| Dad brings home 24 rolls from the first shop and 24 rolls from the second shop. How many rolls is that? | 480 | smallerStep | What is 20 plus 20? | |
| How many people are going on the school trip with 52 children and 6 adults? | 59 | hint | Almost there! Check your adding again to get the exact total. | |
| How many people are going on the school trip with 52 children and 6 adults? | 59 | smallerStep | What is 50 plus 6? | |
| How many people are going on the school trip with 52 children and 6 adults? | 580 | hint | Your number is too big! Try adding 52 children and 6 adults together. | |
| How many minibuses are needed for 58 people when each minibus seats 16? | 3 | hint | You rounded down, but those leftover people still need a ride! Think about how many minibuses we need in total. | |
| How many minibuses are needed for 58 people when each minibus seats 16? | 3 | smallerStep | How many minibuses fit 48 people if each minibus seats 16? | |
| How many minibuses are needed for 58 people when each minibus seats 16? | 40 | hint | It looks like an extra zero snuck into your number! Try again without that extra zero. | |
| How many pounds does Ben save at 5 pounds a week for 6 weeks? | 31 | hint | So close! Check your counting in the scene. Try again! | |
| How many pounds does Ben save at 5 pounds a week for 6 weeks? | 31 | smallerStep | How many pounds are in 1 week at 5 pounds a week? | |
| How many pounds does Ben save at 5 pounds a week for 6 weeks? | 300 | replay | That number is way too big! Watch the scene again and count the total carefully. | |
| How many pounds does Ben have after spending 12 pounds from 30 pounds? | 19 | hint | So close! Check your counting in the scene. Try again! | |
| How many pounds does Ben have after spending 12 pounds from 30 pounds? | 19 | smallerStep | What is 30 minus 10? | |
| How many pounds does Ben have after spending 12 pounds from 30 pounds? | 180 | replay | That is way too big! Watch the scene again to see how many pounds are taken away. | |
| How many pounds does Ben have when his gran gives him 8 pounds more than 18 pounds? | 27 | hint | So close! Check the scene again. Try counting carefully once more. | |
| How many pounds does Ben have when his gran gives him 8 pounds more than 18 pounds? | 27 | smallerStep | What is 10 plus 8? | |
| How many pounds does Ben have when his gran gives him 8 pounds more than 18 pounds? | 260 | smallerStep | Let's add 10 and 8 pounds first! | |
| How many days are in 2 weeks if there are 7 days in a week? | 15 | replay | Let's watch the scene again! Watch the days tick by. How many do you see now? | |
| How many days are in 2 weeks if there are 7 days in a week? | 15 | backup | You are only 1 away. Count again. Multiply weeks by 7 days in a week | |
| How many days are in 2 weeks if there are 7 days in a week? | 140 | smallerStep | What is 1 week times 7 days? | |
| How far does she run in 14 days if she runs 3 km every day? | 43 | hint | So close! Look at the scene again to see where she stopped. Count the days carefully! | |
| How far does she run in 14 days if she runs 3 km every day? | 43 | smallerStep | How much is 3 km for 2 days? | |
| How far does she run in 14 days if she runs 3 km every day? | 420 | hint | Whoops, that number is way too big! Try adding 3 just a few times to find the total for 14 days. | |
| How many cupcakes are in one quarter of 24? | 7 | hint | So close! Remember, one quarter means sharing into 4 equal groups. Check the scene again! | |
| How many cupcakes are in one quarter of 24? | 7 | smallerStep | What is 12 shared into 4 equal groups? | |
| How many cupcakes are in one quarter of 24? | 60 | smallerStep | What is 12 divided by 4? | |
| How many cupcakes are in three quarters of 24 if one quarter is 6? | 19 | hint | So close! Check your count again. Can you find the right total? | |
| How many cupcakes are in three quarters of 24 if one quarter is 6? | 19 | smallerStep | What is 6 plus 6? | |
| How many cupcakes are in three quarters of 24 if one quarter is 6? | 180 | replay | Watch the scene! You added way too many extra cupcakes. Try counting three groups of 6 carefully. | |
| How many cupcakes have no icing if 18 out of 24 have icing? | 7 | hint | You are one cupcake off! Watch the scene again and count the plain cupcakes carefully. | |
| How many cupcakes have no icing if 18 out of 24 have icing? | 7 | smallerStep | If 3 cupcakes have icing out of 5 total, how many have no icing? | |
| How many cupcakes have no icing if 18 out of 24 have icing? | 60 | replay | Watch the scene to see the total number of cupcakes before finding how many have no icing. | |
| A cake is cut into 12 slices. What is a third of 12 slices divided by 3? | 5 | hint | Not quite! Check how many slices make a third of 12 first. | |
| A cake is cut into 12 slices. What is a third of 12 slices divided by 3? | 5 | backup | You are only 1 away. Count again. Divide by the bottom number | |
| A cake is cut into 12 slices. What is a third of 12 slices divided by 3? | 40 | hint | That number is too big! Start by finding a third of 12 slices. | |
| You eat 4 slices and your sister eats 2 slices. How many slices are eaten in total? | 7 | replay | Let's watch the scene again. Watch how many slices we have in total when we put them together! | |
| You eat 4 slices and your sister eats 2 slices. How many slices are eaten in total? | 7 | smallerStep | If you eat 3 slices and your sister eats 2 slices, what is 3 plus 2? | |
| You eat 4 slices and your sister eats 2 slices. How many slices are eaten in total? | 60 | hint | That number is way too big! Try adding just 4 and 2 together carefully. | |
| A cake is cut into 12 slices. 6 slices are eaten. How many slices are left? | 7 | hint | Not quite! Check the scene again to see how many slices are left. | |
| A cake is cut into 12 slices. 6 slices are eaten. How many slices are left? | 7 | smallerStep | If you have 12 slices and eat 5, how many slices are left? | |
| A cake is cut into 12 slices. 6 slices are eaten. How many slices are left? | 60 | hint | That number is much too big! Count the slices eaten away from the whole cake. | |
| How many items are in each of four groups when 32 items are shared equally? | 9 | hint | Close! Count the items in the scene again to see how many fit in each group. | |
| How many items are in each of four groups when 32 items are shared equally? | 9 | smallerStep | How many are in each of 4 groups if 12 items are shared equally? | |
| How many items are in each of four groups when 32 items are shared equally? | 80 | hint | That is way too big! Try sharing 32 items into 4 equal groups. | |
| How many items are in three groups if each group has 8 items? | 25 | hint | So close! Look at the scene again to see that extra item. How many do you count in total? | |
| How many items are in three groups if each group has 8 items? | 25 | smallerStep | How many items are in two groups of 8 items? | |
| How many items are in three groups if each group has 8 items? | 240 | hint | That number is way too big! Try adding 8 three times instead. | |
| What is 200 children shared among 100? | 3 | hint | Check the scene again to see how many children fit into each group! | |
| What is 200 children shared among 100? | 3 | backup | You are only 1 away. Count again. Divide by 100 | |
| What is 200 children shared among 100? | 20 | smallerStep | What is 200 divided by 10? | |
| How many children is 15 groups of 2? | 31 | hint | Close, but check your counting. Try counting those 15 groups of 2 again! | |
| How many children is 15 groups of 2? | 31 | smallerStep | What is 14 groups of 2 children? | |
| How many children is 15 groups of 2? | 300 | replay | Woof! That is way too big. Watch the scene again and see how many children are in each group of 2. | |
| What is 240 dollars divided by 6 months? | 41 | hint | So close! Check your math again to get the exact amount per month. | |
| What is 240 dollars divided by 6 months? | 41 | smallerStep | What is 24 divided by 6? | |
| What is 240 dollars divided by 6 months? | 400 | smallerStep | Let's check 24 divided by 6 first. | |
| What is 40 dollars plus 5 dollars? | 46 | hint | So close! Count again carefully to find the right sum of money. | |
| What is 40 dollars plus 5 dollars? | 46 | smallerStep | What is 40 dollars plus 1 dollar? | |
| What is 40 dollars plus 5 dollars? | 450 | hint | That number is way too big! Add 40 and 5 together carefully. | |
| What is 7 x 6? | 43 | hint | So close! Check your groups of six again. What is 7 times 6? | |
| What is 7 x 6? | 43 | smallerStep | What is 6 plus 6? | |
| What is 7 x 6? | 420 | hint | That answer is way too big! Try adding six fewer groups of six to find the true total. | |
| What is 42 + 9? | 52 | hint | So close! Check your addition again to find the right sum. | |
| What is 42 + 9? | 52 | smallerStep | What is 40 plus 9? | |
| What is 42 + 9? | 510 | hint | Whoops, 510 is much too big! Try adding 42 and 9 again carefully. | |
| Tom is 9. His sister is 2 times as old. How old is she? | 19 | hint | So close! Look at the scene again. Check your adding. | |
| Tom is 9. His sister is 2 times as old. How old is she? | 19 | smallerStep | What is 2 times 2 years? | |
| Tom is 9. His sister is 2 times as old. How old is she? | 180 | smallerStep | What is 9 plus 2 years? | |
| His sister is 18 and his mum is 20 years older than his sister. How old is his mum? | 39 | hint | So close! You are just one year off. Try counting again carefully. | |
| His sister is 18 and his mum is 20 years older than his sister. How old is his mum? | 39 | smallerStep | What is 18 plus 10 years? | |
| His sister is 18 and his mum is 20 years older than his sister. How old is his mum? | 380 | replay | Watch the scene again to see how old the sister is before adding the mum's extra years! | |
| How many cans are in 6 boxes holding 24 cans each? | 145 | hint | So close! Count the cans again very carefully. | |
| How many cans are in 6 boxes holding 24 cans each? | 145 | smallerStep | How many cans are in 1 box holding 5 cans? | |
| How many cans are in 6 boxes holding 24 cans each? | 1440 | hint | That is way too big! Try multiplying 24 by 6 again. | |
| How many cans are on each shelf if 144 cans are packed on 9 shelves equally? | 17 | hint | So close! Check your division again to see how many cans fit on each shelf. | |
| How many cans are on each shelf if 144 cans are packed on 9 shelves equally? | 17 | smallerStep | What is 14 divided by 7? | |
| How many cans are on each shelf if 144 cans are packed on 9 shelves equally? | 160 | smallerStep | What is 90 divided by 9? | |
| What is 4 combined with 8? | 13 | hint | So close! Count all 4 and 8 again to find the total. | |
| What is 4 combined with 8? | 13 | smallerStep | What is 4 combined with 3? | |
| What is 4 combined with 8? | 120 | replay | That is too big! Watch the scene again and count how many items drop in total. | |
| What is 12 combined with 9? | 22 | hint | So close! You are just one away. Check your counting on the scene again. | |
| What is 12 combined with 9? | 22 | smallerStep | What is 12 plus 1? | |
| What is 12 combined with 9? | 210 | hint | That number is much too big. Try adding 12 and 9 again carefully. | |
| What is 21 shared among 3? | 8 | hint | You are very close! Try counting again to find how many each group gets. | |
| What is 21 shared among 3? | 8 | smallerStep | What is 6 shared among 3? | |
| What is 21 shared among 3? | 70 | hint | That is much too big! Try sharing 21 items into 3 equal groups again. | |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | 3.5 | replay | Look at the scene! It went 60 minutes too far. Watch how many hours that makes. | |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | 3.5 | smallerStep | How many hours is 120 minutes if 60 minutes make 1 hour? | |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | 25 | replay | Watch the scene again. Count how many hours fit into 150 minutes, remembering each hour is 60 minutes. | |
| How much is 45 pounds shared among 100? | 1.45 | hint | Not quite! Check your decimal place when dividing by 100. Try again! | |
| How much is 45 pounds shared among 100? | 1.45 | smallerStep | What is 45 divided by 10? | |
| How much is 45 pounds shared among 100? | 4.5 | smallerStep | What is 45 divided by 10 to move the decimal one more place? | |
| What is 40 groups of 0.45 pounds? | 19 | hint | So close! Check your multiplication again to see where that extra pound snuck in. | |
| What is 40 groups of 0.45 pounds? | 19 | smallerStep | What is 10 groups of 0.45 pounds? | |
| What is 40 groups of 0.45 pounds? | 180 | replay | Watch the scene! See how the decimal point moves when multiplying by 40? Let's check that place value together. | |
| How much is left of 45 pounds after 18 pounds? | 28 | hint | You are so close! Check the scene again and count carefully to find the right number. | |
| How much is left of 45 pounds after 18 pounds? | 28 | smallerStep | What is 45 minus 10? | |
| How much is left of 45 pounds after 18 pounds? | 270 | smallerStep | What is 15 minus 8? | |
| How many points are 7 and 12 together? | 20 | hint | So close! You are just one point off. Let's count again! | |
| How many points are 7 and 12 together? | 20 | smallerStep | What is 7 and 5 together? | |
| How many points are 7 and 12 together? | 190 | replay | That is much too big! Watch the scene again to see how many points we start with. | |
| How many points are 19 and 5 altogether? | 25 | hint | So close! Let's watch the scene again and count the points together. | |
| How many points are 19 and 5 altogether? | 25 | smallerStep | What is 19 plus 1 more point? | |
| How many points are 19 and 5 altogether? | 240 | replay | That answer is way too big! Let's watch the scene again and count the points together. | |
| How many points are in each game when 24 points are shared among 3 games? | 9 | hint | Close! Check the scene again. How many points are left to share? | |
| How many points are in each game when 24 points are shared among 3 games? | 9 | smallerStep | How many points fit in 3 games if we use 6 points? | |
| How many points are in each game when 24 points are shared among 3 games? | 80 | replay | Watch the scene again. Notice how many points we start with before sharing them into 3 games. | |
| How many of the 63 sheep are in each of the 7 equal parts? | 10 | hint | So close! Check the scene again to see how many sheep are left over. | |
| How many of the 63 sheep are in each of the 7 equal parts? | 10 | smallerStep | What is 14 divided by 7? | |
| How many of the 63 sheep are in each of the 7 equal parts? | 90 | hint | That number is way too big! Try dividing 63 sheep by 7 equal parts again carefully. | |
| How many sheep are in 2 parts when each part has 9 sheep? | 19 | hint | Close! Check your count again. How many sheep are in each part? | |
| How many sheep are in 2 parts when each part has 9 sheep? | 19 | smallerStep | If 1 part has 9 sheep, what is 9 plus 9? | |
| How many sheep are in 2 parts when each part has 9 sheep? | 180 | replay | That's way too many! Watch the scene again and count how many groups of sheep you see. | |
| How many loaves are left each day if a baker makes 45 loaves and sells 38? | 8 | hint | So close! Count the unsold loaves in the scene again carefully. | |
| How many loaves are left each day if a baker makes 45 loaves and sells 38? | 8 | smallerStep | What is 5 minus 4? | |
| How many loaves are left each day if a baker makes 45 loaves and sells 38? | 70 | hint | That is way too big! Take away 38 from 45. What do you get? | |
| How many loaves are left over after 5 days if 7 loaves are left each day? | 36 | hint | So close! Try multiplying 5 days by 7 loaves again. | |
| How many loaves are left over after 5 days if 7 loaves are left each day? | 36 | smallerStep | What is 5 groups of 6 loaves? | |
| How many loaves are left over after 5 days if 7 loaves are left each day? | 350 | hint | That's way too big! Check your zeroes when multiplying 5 by 7. | |
| How many packs of 8 pens are in 40 pens? | 6 | hint | Not quite! Check the scene to see how many groups fit. Try again! | |
| How many packs of 8 pens are in 40 pens? | 6 | smallerStep | How many packs of 8 pens are in 16 pens? | |
| How many packs of 8 pens are in 40 pens? | 50 | smallerStep | How many packs of 8 pens are in 24 pens? | |
| How much do 5 packs cost at 6 pounds each? | 31 | hint | So close! You added an extra pound. Try counting 5 packs at 6 pounds each again. | |
| How much do 5 packs cost at 6 pounds each? | 31 | smallerStep | What is 2 times 6 pounds? | |
| How much do 5 packs cost at 6 pounds each? | 300 | replay | That number is much too big! Watch the scene to see the real stack of packs. | |
| How many cm are in 3 metres if each metre is 100 cm? | 301 | replay | Watch the scene again. The puppy goes a little too far. Check your count and try once more! | |
| How many cm are in 3 metres if each metre is 100 cm? | 301 | smallerStep | How many cm are in 1 metre if each metre is 100 cm? | |
| How many cm are in 3 metres if each metre is 100 cm? | 3000 | smallerStep | How many cm are in 2 metres if each metre is 100 cm? | |
| Ella has 300 cm of ribbon and cuts off 85 cm. How many cm are left? | 216 | hint | So close! Watch the scene carefully and try subtracting 85 from 300 once more. | |
| Ella has 300 cm of ribbon and cuts off 85 cm. How many cm are left? | 216 | smallerStep | What is 30 minus 8? | |
| Ella has 300 cm of ribbon and cuts off 85 cm. How many cm are left? | 2150 | hint | That number is ten times too big! Try taking 85 away from 300 again very carefully. | |
| How many chairs are there in total across 9 tables with 6 chairs each? | 55 | hint | So close! Check your counting on the chairs in the scene again to get the exact total. | |
| How many chairs are there in total across 9 tables with 6 chairs each? | 55 | smallerStep | How many chairs in 2 tables with 6 chairs each? | |
| How many chairs are there in total across 9 tables with 6 chairs each? | 540 | hint | That is way too big! Try adding 6 nine times to find the correct total of chairs. | |
| How many chairs are empty if 47 people sit down out of 54 total chairs? | 8 | replay | Look at the scene again. Count how many chairs are left empty at the very end! | |
| How many chairs are empty if 47 people sit down out of 54 total chairs? | 8 | smallerStep | How many chairs are empty if 3 people sit down out of 5 total chairs? | |
| How many chairs are empty if 47 people sit down out of 54 total chairs? | 70 | replay | Watch the scene closely. See how many chairs are empty at the end instead of combining the numbers! | |
| How many grams do 2 bags of 900 g weigh? | 1801 | hint | So close! Try adding those two bags again carefully. | |
| How many grams do 2 bags of 900 g weigh? | 1801 | smallerStep | What is 900 plus 1? | |
| How many grams do 2 bags of 900 g weigh? | 18000 | replay | That is way too big! Watch the scene again and look at how many bags we have. | |
| How many whole cakes can she make from 1800 g of flour using 250 g per cake? | 8 | replay | You have 1800 g, but 8 cakes need 200 g more! Watch the scene again to see how many cakes fit. | |
| How many whole cakes can she make from 1800 g of flour using 250 g per cake? | 8 | smallerStep | How many whole cakes fit in 500 g of flour using 250 g per cake? | |
| How many whole cakes can she make from 1800 g of flour using 250 g per cake? | 70 | hint | That is way too big! Check your zeroes and see how many whole cakes actually fit into 1800 g. | |
| If Raj works 6 hours on Saturday and 4 hours on Sunday, how many hours did he work in total? | 11 | hint | So close! Check the scene again to see how many extra hours were added. | |
| If Raj works 6 hours on Saturday and 4 hours on Sunday, how many hours did he work in total? | 11 | smallerStep | If Raj works 6 hours on Saturday and 2 hours on Sunday, how many hours is that? | |
| If Raj works 6 hours on Saturday and 4 hours on Sunday, how many hours did he work in total? | 100 | hint | That number is way too big! Add just Saturday's 6 hours and Sunday's 4 hours together. | |
| If Raj earns 12 pounds an hour and works 10 hours, how much does he earn? | 121 | replay | So close! Watch the scene again where the extra pound is added. Let's check the math. | |
| If Raj earns 12 pounds an hour and works 10 hours, how much does he earn? | 121 | smallerStep | What is 12 pounds plus 10 pounds? | |
| If Raj earns 12 pounds an hour and works 10 hours, how much does he earn? | 1200 | hint | That is way too big! Check how many hours Raj worked and multiply carefully by 12. | |
| What is 90 litres divided by 3? | 31 | hint | So close! Check your counting on the tens. Try again! | |
| What is 90 litres divided by 3? | 31 | smallerStep | What is 9 divided by 3? | |
| What is 90 litres divided by 3? | 300 | smallerStep | What is 9 litres divided by 3? | |
| How many more litres are needed than 30 litres to make 90 litres? | 61 | hint | So close! Check the scene again to see how many litres you have. | |
| How many more litres are needed than 30 litres to make 90 litres? | 61 | smallerStep | What is 50 take away 30? | |
| How many more litres are needed than 30 litres to make 90 litres? | 600 | hint | That answer is way too big! Take away 30 litres from 90 litres to find out how many more we need. | |

## Scenes, for a person to mark

| Question | Picture | Emoji | Too small | Right | Too big | Hint | Suits? |
|---|---|---|---|---|---|---|---|
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | fill | 👨‍🍳 🥖 | You are {gap} rolls short. | The baker makes fresh rolls throughout the day. | You are {gap} rolls over. | Add the rolls made in the morning and afternoon. | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | fill | 🚌 🧒 | You are {gap} people short. | More people get on the bus. | You are {gap} people over. | Add the people who get on to the people already on the bus. | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | line | 🚶‍♀️ 👣 | Mia still needs to walk {gap} metres. | Mia walks the complete total distance. | It goes {gap} metres too far. | Add the two distances together | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | fill | 💧 💧 | You are {gap} litres short. | you pour more water in | You are {gap} litres over. | Add the two amounts together | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | fill | 🚶 🍎 | You are {gap} apples short. | Put them together | You are {gap} apples over. | Add the two numbers together | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | fill | 📖 📖 | You are {gap} books short. | Some books are out on loan | You are {gap} books over. | Subtract the books on loan from the total books | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | line | 🌳 🌳 | It stops {gap} metres too soon. | The tree stands tall against the sky | It goes {gap} metres too far. | Subtract the house height from the tree height | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | line | 🚴 🛤️ | It stops {gap} km too soon. | ride the remaining distance | {gap} km more to ride | Subtract the distance ridden from the total distance. | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | fill | 👦 ⭐ | You are {gap} stickers short. | You share some stickers with a friend. | You are {gap} stickers over. | Subtract to find how many are left. | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | fill | 💧 💧 | {gap} litres are missing. | Adding this amount reaches the top. | You are {gap} litres over. | Subtract to find the difference. | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | fill | 📦 ✏️ | You are {gap} pencils short. | There are multiple boxes. | You are {gap} pencils over. | Multiply the number of boxes by the pencils in one box. | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | line | 🏊 🏊 | It stops {gap} lengths too soon. | They swim lengths each day | It goes {gap} lengths too far. | Multiply daily lengths by the number of days | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | fill | 🎟️ 💷 | You are {gap} pounds short. | Each ticket costs the same amount and we need multiple tickets | You are {gap} pounds over. | Multiply the number of tickets by the cost of each ticket. | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | line | 🐌 📏 | It stops {gap} metres too soon. | The snail travels for several hours | {gap} metres is the distance covered | Multiply the hours by the distance per hour | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | fill | 🚶 🪑 | You are {gap} chairs short. | Each row has many chairs | You are {gap} chairs over. | Multiply the number of rows by the chairs in each row | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | fill | 🚐 🧒 | {gap} children need one more minibus. | Each minibus takes that many children. | {gap} children need one more minibus. | Divide the total children by the capacity of one minibus. | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | fill | ✂️ 🎗️ | {gap} cm of ribbon is left | You cut several pieces | You need {gap} more cm for that. | Divide the total length by the piece length | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | share | 🍇 🍇 | {gap} grapes have no friend. | That is exactly right. | You need {gap} more grapes for that. | Share the total equally among friends. | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | line | 🐸 🪨 | It stops {gap} metres too soon. | total river width | {gap} metres are fully covered by stones | Divide the total width by the length each stone covers. | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | fill | 🥕 🥕 | {gap} carrots are left over | Carrots are packed into bags | You need {gap} more carrots for that. | Divide the total carrots by the number per bag | |
| How much do 3 pens cost at 2 pounds each? | fill | 👦 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply the number of pens by the price per pen | |
| How much does Sam spend in total with 6 pounds for pens and 7 pounds for the book? | fill | 👦 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Add the cost of the book to the cost of the pens | |
| How many eggs are in 5 boxes of 12 eggs? | fill | 📦 🥚 | You are {gap} eggs short. | That is exactly right. | To find the total, calculate {gap} more eggs. | Multiply boxes by eggs in each box | |
| How many are left from 60 eggs when 8 eggs break? | fill | 🍳 🍳 | You are {gap} eggs short. | That is exactly right. | You are {gap} eggs over. | Subtract broken eggs from the total | |
| A shirt costs 40 pounds. It is reduced by 10 pounds. What is the new price? | fill | 👕 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Subtract the reduction from the original price | |
| Each shirt costs 30 pounds. You buy 2 of them. What do you pay? | fill | 👕 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply the new price by the number of shirts | |
| What is 80 km plus 65 km? | line | 🚆 🛤️ | It stops {gap} km too soon. | That is exactly right. | It goes {gap} km too far. | Add the first two distances | |
| What is 145 km plus 90 km? | line | 🚆 🛤️ | It stops {gap} km too soon. | That is exactly right. | It goes {gap} km too far. | Add the third distance to the previous total | |
| How many pages does Lena read in 6 days at 20 pages a day? | fill | 📖 📖 | She needs {gap} pages. | That is exactly right. | You are {gap} pages over. | Multiply the pages read each day by the number of days. | |
| How many pages are left if 120 pages are read from the 200 pages? | fill | 📖 📖 | You are {gap} pages short. | That is exactly right. | You are {gap} pages over. | Subtract the pages read from the total pages in the book. | |
| What is 8 meters added to 8 meters? | fill | 🚶 🌳 | You are {gap} m short. | That is exactly right. | You are {gap} m over. | Add both lengths together | |
| What is 5 meters added to 5 meters? | fill | 🚶 🌳 | You are {gap} m short. | That is exactly right. | You are {gap} m over. | Add both widths together | |
| What is 16 meters added to 10 meters? | fill | 🚶 🌳 | You are {gap} m short. | That is exactly right. | You are {gap} m over. | Add the two totals together | |
| How much is the bill when 4 friends share 60 pounds? | share | 🏃 💷 | {gap} pounds are left to pay. | That is exactly right. | You need {gap} more pounds for that. | Divide the total bill by the number of friends. | |
| How much does each pay when each adds a 3 pound tip to 15 pounds? | fill | 🏃 💷 | {gap} pounds are needed. | That is exactly right. | You are {gap} pounds over. | Add the tip to the share for each friend. | |
| What is the cost of 4 games at 15 pounds each? | fill | 🏃 💷 | You need {gap} pounds for the games | That is exactly right. | You are {gap} pounds over. | Multiply the number of games by the cost of each game | |
| How much money is left after spending 60 pounds from 100 pounds? | fill | 🏃 💷 | You are short by {gap} pounds | That is exactly right. | You are {gap} pounds over. | Subtract the total cost from your starting money | |
| How many children are there in total with 13 girls and 15 boys? | fill | 🧒 🧒 | You are {gap} children short. | That is exactly right. | You are {gap} children over. | Add the number of girls and boys to find the total class size | |
| How many teams are there for 28 children when they get into teams of 4? | fill | 🧒 🧒 | {gap} children have no team | That is exactly right. | You need {gap} more children for that. | Divide the total number of children by 4 to find the number of teams | |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. What is the net rate? | fill | 💧 💧 | {gap} litres per minute net water flow. | That is exactly right. | You are {gap} litres per minute over. | Find the net rate by subtracting the leak rate from the fill rate. | |
| How much water is there after 5 minutes with a net rate of 7? | fill | 💧 💧 | You are {gap} litres short. | That is exactly right. | You are {gap} litres over. | Multiply the net rate by the total time. | |
| What is 80 pounds divided by 100? | fill | 🚶 💷 | {gap} pound are left over. | That is exactly right. | You need {gap} more pound for that. | Divide the total by 100 to find 1% | |
| How much is 25 percent when 1% is 0.8 pounds? | fill | 🚶 💷 | You are {gap} pound short. | That is exactly right. | You are {gap} pound over. | Multiply 1% by the discount percentage | |
| What is 80 pounds minus 20 pounds? | fill | 🚶 💷 | You are {gap} pound short. | That is exactly right. | You are {gap} pound over. | Subtract the discount from the original price | |
| Dad buys 4 packs of 6 rolls. How many rolls is that? | fill | 📦 🥖 | You are {gap} rolls short. | That is exactly right. | You are {gap} rolls over. | Multiply the packs by rolls per pack | |
| Dad buys 3 packs of 8 rolls. How many rolls is that? | fill | 📦 🥖 | You are {gap} rolls short. | That is exactly right. | You are {gap} rolls over. | Multiply the packs by rolls per pack | |
| Dad brings home 24 rolls from the first shop and 24 rolls from the second shop. How many rolls is that? | fill | 🥖 🥖 | You are {gap} rolls short. | That is exactly right. | You are {gap} rolls over. | Add the two amounts together | |
| How many people are going on the school trip with 52 children and 6 adults? | fill | 🚌 🧒 | You are {gap} people short. | That is exactly right. | You are {gap} people over. | Add the children and adults to find the total people. | |
| How many minibuses are needed for 58 people when each minibus seats 16? | fill | 🚌 🚐 | {gap} people are left over. | That is exactly right. | There is room for {gap} more people. | Divide the total people by the number of seats per minibus. | |
| How many pounds does Ben save at 5 pounds a week for 6 weeks? | fill | 🏃 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply the weekly savings by the number of weeks. | |
| How many pounds does Ben have after spending 12 pounds from 30 pounds? | fill | 🏃 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Subtract the amount spent from the total savings. | |
| How many pounds does Ben have when his gran gives him 8 pounds more than 18 pounds? | fill | 🏃 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Add the amount given by his gran to the total. | |
| How many days are in 2 weeks if there are 7 days in a week? | line | 🏃‍♀️ 📅 | It stops {gap} days too soon. | That is exactly right. | It goes {gap} days too far. | Multiply weeks by 7 days in a week | |
| How far does she run in 14 days if she runs 3 km every day? | line | 🏃‍♀️ 👟 | It stops {gap} km too soon. | That is exactly right. | It goes {gap} km too far. | Multiply daily distance by 14 days | |
| How many cupcakes are in one quarter of 24? | share | 🧁 🧁 | {gap} cupcakes are left over. | That is exactly right. | You need {gap} more cupcakes for that. | divide the total by the denominator | |
| How many cupcakes are in three quarters of 24 if one quarter is 6? | fill | 🧁 🧁 | You are {gap} cupcakes short. | That is exactly right. | You are {gap} cupcakes over. | multiply by the numerator | |
| How many cupcakes have no icing if 18 out of 24 have icing? | fill | 🧁 🧁 | You are {gap} cupcakes short. | That is exactly right. | You are {gap} cupcakes over. | subtract the number with icing from the total | |
| A cake is cut into 12 slices. What is a third of 12 slices divided by 3? | share | 🍰 🍰 | {gap} slices are left over. | That is exactly right. | You need {gap} more slices for that. | Divide by the bottom number | |
| You eat 4 slices and your sister eats 2 slices. How many slices are eaten in total? | fill | 🍰 🍰 | You are {gap} slices short. | That is exactly right. | You are {gap} slices over. | Add the slices eaten together | |
| A cake is cut into 12 slices. 6 slices are eaten. How many slices are left? | fill | 🍰 🍰 | You are {gap} slices short. | That is exactly right. | You are {gap} slices over. | Subtract the eaten slices from the total | |
| How many items are in each of four groups when 32 items are shared equally? | share | 🏃 📦 | {gap} items are left over. | That is exactly right. | You need {gap} more items for that. | Divide by the bottom number | |
| How many items are in three groups if each group has 8 items? | fill | 🏃 📦 | You are {gap} items short. | That is exactly right. | You are {gap} items over. | Multiply by the top number | |
| What is 200 children shared among 100? | fill | 🧒 🧒 | {gap} children are left over. | That is exactly right. | You need {gap} more children for that. | Divide by 100 | |
| How many children is 15 groups of 2? | fill | 🧒 🧒 | You are {gap} children short. | That is exactly right. | You are {gap} children over. | Multiply by 15 | |
| What is 240 dollars divided by 6 months? | fill | 📱 📱 | {gap} dollars are left over. | That is exactly right. | You need {gap} more dollars for that. | Divide the total cost by the number of months | |
| What is 40 dollars plus 5 dollars? | fill | 📱 📱 | You are {gap} dollars short. | That is exactly right. | You are {gap} dollars over. | Add the monthly postage cost to the monthly phone payment | |
| What is 7 x 6? | fill | 🚗 📦 | You are {gap} product short. | That is exactly right. | You are {gap} product over. | Multiply the numbers together. | |
| What is 42 + 9? | fill | 🚗 📦 | You are {gap} total short. | That is exactly right. | You are {gap} total over. | Add the numbers together. | |
| Tom is 9. His sister is 2 times as old. How old is she? | fill | 🏃 🎂 | You are {gap} years short. | That is exactly right. | You are {gap} years over. | Multiply the age by 2 | |
| His sister is 18 and his mum is 20 years older than his sister. How old is his mum? | fill | 🏃 🎂 | You are {gap} years short. | That is exactly right. | You are {gap} years over. | Add 20 to the sister's age | |
| How many cans are in 6 boxes holding 24 cans each? | fill | 📦 🥫 | {gap} cans are needed. | That is exactly right. | You are {gap} cans over. | Multiply the number of boxes by cans per box. | |
| How many cans are on each shelf if 144 cans are packed on 9 shelves equally? | fill | 🥫 🥫 | {gap} cans are left over. | That is exactly right. | You need {gap} more cans for that. | Divide the total cans by the number of shelves. | |
| What is 4 combined with 8? | fill | ➕ 🔢 | You are {gap} total short. | That is exactly right. | You are {gap} total over. | Combine the first two numbers | |
| What is 12 combined with 9? | fill | ➕ 🔢 | You are {gap} total short. | That is exactly right. | You are {gap} total over. | Include the final number | |
| What is 21 shared among 3? | fill | ➗ 🔢 | {gap} numbers are left over. | That is exactly right. | You need {gap} more numbers for that. | Share the total equally by the count of numbers | |
| A film starts at 4 and lasts 150 minutes. How many hours is that? | line | ⏱️ ⌛ | It stops {gap} minutes too soon. | That is exactly right. | It goes {gap} minutes too far. | Divide by the number of minutes in an hour. | |
| How much is 45 pounds shared among 100? | fill | 🏃 💷 | {gap} pounds are left over. | That is exactly right. | You need {gap} more pounds for that. | Divide the price by 100 to find 1% | |
| What is 40 groups of 0.45 pounds? | fill | 🏃 💷 | You are {gap} pounds short. | That is exactly right. | You are {gap} pounds over. | Multiply 1% by 40 to find the discount | |
| How much is left of 45 pounds after 18 pounds? | line | 🏃 💷 | It stops {gap} pounds too soon. | That is exactly right. | It goes {gap} pounds too far. | Subtract the discount from the original price | |
| How many points are 7 and 12 together? | fill | 🏀 🏀 | You are {gap} points short. | That is exactly right. | You are {gap} points over. | Add the first two scores together | |
| How many points are 19 and 5 altogether? | fill | 🏀 🏀 | You are {gap} points short. | That is exactly right. | You are {gap} points over. | Add the third score to the total | |
| How many points are in each game when 24 points are shared among 3 games? | fill | 🏀 🏀 | {gap} points is needed to find the average. | That is exactly right. | You need {gap} more points for that. | Divide the total by the number of games | |
| How many of the 63 sheep are in each of the 7 equal parts? | fill | 🐑 🐑 | {gap} sheep are left over. | That is exactly right. | You need {gap} more sheep for that. | Divide by the bottom number | |
| How many sheep are in 2 parts when each part has 9 sheep? | fill | 🐑 🐑 | You are {gap} sheep short. | That is exactly right. | You are {gap} sheep over. | Multiply by the top number | |
| How many loaves are left each day if a baker makes 45 loaves and sells 38? | fill | 👨‍🍳 🍞 | You are {gap} loaves short. | That is exactly right. | You are {gap} loaves over. | Subtract to find the loaves made each day | |
| How many loaves are left over after 5 days if 7 loaves are left each day? | fill | 👨‍🍳 🍞 | You are {gap} loaves short. | That is exactly right. | You are {gap} loaves over. | Multiply by the number of days | |
| How many packs of 8 pens are in 40 pens? | fill | 📦 📦 | {gap} packs are left | That is exactly right. | You need {gap} more packs for that. | Divide 40 by 8 | |
| How much do 5 packs cost at 6 pounds each? | fill | 💷 💷 | {gap} pounds short | That is exactly right. | You are {gap} pounds over. | Multiply 5 by 6 | |
| How many cm are in 3 metres if each metre is 100 cm? | line | 👧 🎀 | Ella needs {gap} cm. | That is exactly right. | It goes {gap} cm too far. | Convert meters to centimeters | |
| Ella has 300 cm of ribbon and cuts off 85 cm. How many cm are left? | line | 👧 🎀 | It stops {gap} cm too soon. | That is exactly right. | It goes {gap} cm too far. | Subtract the cut length | |
| How many chairs are there in total across 9 tables with 6 chairs each? | fill | 🪑 🪑 | You are {gap} chairs short. | That is exactly right. | {gap} chairs are empty | Multiply the number of tables by chairs per table | |
| How many chairs are empty if 47 people sit down out of 54 total chairs? | fill | 🪑 🪑 | {gap} chairs remain empty | That is exactly right. | {gap} chairs are empty | Subtract the seated people from the total chairs | |
| How many grams do 2 bags of 900 g weigh? | fill | 👩‍🍳 🛍️ | You are {gap} g short. | That is exactly right. | You are {gap} g over. | Multiply bags by weight | |
| How many whole cakes can she make from 1800 g of flour using 250 g per cake? | fill | 👩‍🍳 🍰 | {gap} g are left over. | That is exactly right. | You need {gap} more g for that. | Divide total flour by flour per cake, rounding down | |
| If Raj works 6 hours on Saturday and 4 hours on Sunday, how many hours did he work in total? | fill | 👷 ⏱️ | You are {gap} hours short. | That is exactly right. | Then {gap} more hours are worked. | Add the hours worked on Saturday and Sunday. | |
| If Raj earns 12 pounds an hour and works 10 hours, how much does he earn? | fill | 👷 💷 | You are {gap} pounds short. | That is exactly right. | Then {gap} more pounds are earned. | Multiply the total hours by the hourly rate. | |
| What is 90 litres divided by 3? | fill | 💧 💧 | {gap} litres are left over. | That is exactly right. | You need {gap} more litres for that. | Divide by 3 | |
| How many more litres are needed than 30 litres to make 90 litres? | fill | 💧 💧 | You are {gap} litres short. | That is exactly right. | You are {gap} litres over. | Subtract the current amount | |
