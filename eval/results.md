# Results

Run on 2026-12-25.

| Test | Score |
|---|---|
| Reading: scene agent | 30 of 30 |
| Reading: word matcher | 24 of 30 |
| Rounding chosen correctly, where the question fixes it | 3 of 3 |
| Teaching: messages that give away the right answer | 0 of 60 |
| Teaching: messages from the backup tutor | 0 of 60 |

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
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 4 multiply 8 | 4 multiply 8, round none | yes |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 11 multiply 18 | 11 multiply 18, round none | yes |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 100 divide 14 | 100 divide 14, round up | yes |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 90 divide 12 | 90 divide 12, round down | yes |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 48 divide 6 | 48 divide 6, round none | yes |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 35 divide 5 | 35 divide 5, round none | yes |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 130 divide 10 | 130 divide 10, round none | yes |
| Sam buys 3 pens at 2 pounds each and a book for 7 pounds. How much does Sam spend? | refuse | more than one sum | yes |
| There are 5 boxes of 12 eggs. 8 eggs break. How many are left? | refuse | more than one sum | yes |
| A shirt costs 40 pounds. It is reduced by 10 pounds and then you buy 2 of them. What do you pay? | refuse | more than one sum | yes |
| A train goes 80 km in the first hour, 65 km in the second and 90 km in the third. How far does it go? | refuse | more than one sum | yes |
| Lena reads 20 pages a day for 6 days. The book has 200 pages. How many pages are left? | refuse | more than one sum | yes |
| A garden is 8 metres long and 5 metres wide. How long is the fence all the way around it? | refuse | more than one sum | yes |
| 4 friends share a bill of 60 pounds, then each adds a 3 pound tip. How much does each friend pay? | refuse | more than one sum | yes |
| You have 100 pounds. You buy 4 games at 15 pounds each. How much money is left? | refuse | more than one sum | yes |
| A class has 13 girls and 15 boys. They get into teams of 4. How many teams are there? | refuse | more than one sum | yes |
| A tap fills 9 litres a minute and a leak loses 2 litres a minute. How much water is there after 5 minutes? | refuse | more than one sum | yes |

## Teaching, for a person to mark

| Question | Typed | Tool | Message | Helps? |
|---|---|---|---|---|
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 65 | hint | So close! Check your counting on the rolls once more. | |
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 65 | smallerStep | Add 30 and 20 rolls together first. | |
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | 640 | replay | Watch the scene again. Those extra stacks of rolls make the answer way too big. Let's add them again carefully! | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 26 | hint | So close! Watch the bus scene again to check the number of people who get on. | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 26 | smallerStep | Add 10 and 5 people together. | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | 250 | smallerStep | Let's add smaller numbers first. What is 10 plus 8? | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 771 | hint | So close! Watch the last step again and check your addition carefully. | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 771 | smallerStep | What is 40 plus 30? | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | 7700 | replay | Watch the scene again to see how many metres Mia walked. | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 3.2 | replay | Let's watch the scene again to see how much water we poured in. | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 3.2 | smallerStep | What is 1 plus 1? | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | 22 | hint | Check your decimal point! 22 is ten times too big. Try adding 1.5 and 0.7 again carefully. | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 32 | hint | Close! Count your apples again to find the total. | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 32 | smallerStep | What is 12 plus 9? | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | 310 | replay | Watch the scene again. Notice how many bags of apples we have! | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 256 | hint | So close! Check your subtraction again. How many books stay in the library? | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 256 | smallerStep | What is 10 minus 4? | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | 2550 | replay | Watch the scene again to see how many books were taken away. Try subtracting once more! | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 6 | hint | Let's check the heights again! Count how much taller the 14-metre tree is compared to the 9-metre house. | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 6 | smallerStep | What is 10 minus 6? | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | 50 | replay | Watch the scene again to see the real height difference between the tree and the house! | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 26 | hint | So close! Look at the scene again to double check your last step. | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 26 | smallerStep | You went one step too far. Let us try a smaller one: what is 12 minus 7? | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | 250 | replay | That number is too big! Watch the scene again to see the total distance the cyclist needs to ride. | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 33 | hint | So close! Try counting the stickers again to find the right number. | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 33 | smallerStep | What is 10 minus 3? | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | 320 | smallerStep | What is 10 minus 8? | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 66 | hint | So close! Check your counting in the scene. Try again! | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 66 | smallerStep | How many litres left to reach 20 if you have 13? | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | 650 | replay | Watch the scene again to see the tank fill up. How many litres fit in total? | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 145 | hint | So close! Check your last add step to make sure you counted every pencil. | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 145 | smallerStep | What is 24 plus 24 pencils? | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | 1440 | replay | Watch the scene again to see how many boxes we have. Try multiplying again! | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 106 | hint | So close! Check your addition or multiplication for 7 days of swimming and try again. | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 106 | smallerStep | What is 15 times 6 lengths? | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | 1050 | replay | Watch the scene again. Notice how many lengths are added each day. Try multiplying again! | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 118 | hint | So close! Check your addition or multiplication again to get the exact cost for all the tickets. | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 118 | smallerStep | What is 10 times 9? | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | 1170 | replay | Look at the scene! That answer is way too big. Let's multiply 13 by 9 again carefully. | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 33 | hint | So close! Count again carefully to find the right number of metres. | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 33 | smallerStep | How much is 4 groups of 1? | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | 320 | replay | That was way too big! Watch the snail crawl hour by hour in the scene. | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 199 | hint | Close! Check your adding or multiplying again to make sure every chair is counted right. | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 199 | smallerStep | What is 1 row with 18 chairs? | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | 1980 | hint | That answer is too big! Try multiplying the rows and chairs again carefully. | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 7 | replay | Watch the scene again. Those 2 leftover children still need a ride! How many minibuses do we need in all? | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 7 | smallerStep | If each minibus holds 14 children, how many minibuses fit 14 children? | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | 80 | hint | Look at the total children. 80 is way too many minibuses for just 100 children! Try a much smaller number. | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 8 | replay | Watch the scene again. Notice how there is not quite enough ribbon left for that last piece! | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 8 | smallerStep | How many 12 cm pieces fit in 24 cm? | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | 70 | hint | Woof! That number is way too big. Try dividing 90 by 12 again without adding extra zeros! | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 9 | replay | Let's watch the scene again. Watch how many grapes are left over! | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 9 | smallerStep | What is 12 shared by 6? | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | 80 | hint | That number is way too big! Try sharing 48 grapes among the 6 friends again carefully. | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 8 | hint | Watch the scene. Notice how the last stone goes past the edge? Check your counting again! | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 8 | smallerStep | If a river is 30 metres wide and each stone covers 5 metres, how many stones reach the other side? | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | 70 | smallerStep | If a river is 10 metres wide and stones cover 5 metres, how many stones reach the other side? | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 14 | replay | Woof! Look at the scene—see those extra carrots left over? Count them up and check your totals again! | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 14 | smallerStep | How many bags of 10 fit into 20 carrots? | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | 130 | smallerStep | How many bags fit into 20 carrots of 10? | |

## Scenes, for a person to mark

| Question | Picture | Emoji | Too small | Right | Too big | Hint | Suits? |
|---|---|---|---|---|---|---|---|
| A baker makes 36 rolls in the morning and 28 rolls in the afternoon. How many rolls does the baker make? | fill | 👨‍🍳 🥐 | You need {gap} more rolls. | Spot on! That is the correct total. | You have {gap} rolls too many. | How many rolls are there in total? | |
| A bus has 17 people on it. At the next stop 8 more get on. How many people are on the bus now? | fill | 🚌 👤 | Too few! There are {gap} missing people. | Spot on! That is the correct total. | Too many! There are {gap} extra people. | How many people are on the bus in total? | |
| Mia walks 450 metres to the shop, then 320 metres to the park. How far does she walk? | line | 🚶‍♀️ 🚶‍♀️ | You need to go {gap} metres further. | That is the correct distance! | You went {gap} metres too far. | How far is the total walk? | |
| A jug holds 1.5 litres of water. You pour in 0.7 litres more. How much water is in the jug? | fill | 🚰 💧 | You need {gap} more litres of water in the jug. | That is the correct amount of water in the jug. | You have {gap} litres too much water in the jug. | How much is 1.5 plus 0.7? | |
| There are twelve apples in one bag and nineteen in another. How many apples are there altogether? | fill | 🍎 🍎 | That is {gap} apples too few. | Spot on! | That is {gap} apples too many. | How many is 12 and 19? | |
| A library has 340 books. 85 are out on loan. How many are still in the library? | fill | 📚 📖 | {gap} too few. | Correct! | {gap} too many. | How many are left? | |
| A tree is 14 metres tall and a house is 9 metres tall. How much taller is the tree? | line | 🚶 🌳 | The tree is {gap} metres too short. | Spot on! The tree is that much taller. | The tree is {gap} metres too tall. | What is the difference in height? | |
| A cyclist needs to ride 72 km. They have ridden 47 km. How far is left? | line | 🚴 🚴 | You are short by {gap} km. | Spot on, exactly the right distance! | You went {gap} km too far. | How many more to reach the total? | |
| You have 50 stickers and give 18 to a friend. How many do you have now? | fill | 👦 ⭐ | You need {gap} more stickers to give away. | Spot on, exactly the right number of stickers left! | You gave away {gap} too many stickers! | Take away the stickers you gave to your friend. | |
| A tank holds 200 litres. It has 135 litres in it. How many more litres will fill it? | fill | 💧 💧 | {gap} litres too few. | Spot on! | {gap} litres too many. | What is the difference between the total and what is there? | |
| A box holds 24 pencils. How many pencils are in 6 boxes? | fill | 📦 ✏️ | You are short by {gap} pencils. | Spot on, exactly the right number of pencils. | That is {gap} pencils too many. | How many pencils in all the boxes? | |
| A swimmer does 15 lengths every day. How many lengths do they swim in 7 days? | line | 🏊 🏊 | That is {gap} lengths too few. | Spot on! That is the correct total. | That is {gap} lengths too many. | How many lengths in 7 days? | |
| One ticket costs 9 pounds. How much do 13 tickets cost? | fill | 🎟️ 🎟️ | That is {gap} pounds too short. | That is correct! | That is {gap} pounds too much. | How much for 13 groups of 9? | |
| A snail moves 4 metres in an hour. How far does it go in eight hours? | line | 🐌 🌿 | That is {gap} metres too short. | Spot on! | That is {gap} metres too far. | How many hours are there? | |
| There are 11 rows of chairs with 18 chairs in each row. How many chairs are there? | fill | 👤 🪑 | Too few chairs by {gap} chairs. | Correct, that is the exact total. | Too many chairs by {gap} chairs. | What is 11 multiplied by 18? | |
| A minibus carries 14 children. 100 children are going on a trip. How many minibuses are needed? | fill | 🚐 👶 | {gap} more children need a minibus. | That is the correct number of minibuses. | {gap} too many minibuses. | How many groups of 14 fit into 100? | |
| A ribbon is 90 cm long. How many full 12 cm pieces can you cut from it? | fill | ✂️ 🎗️ | Not enough ribbon. You are short by {gap} cm. | Spot on! That is the correct number of pieces. | Too many pieces. You are short by {gap} cm. | How many groups of 12 cm fit into 90 cm? | |
| 48 grapes are shared equally by 6 friends. How many grapes does each friend get? | share | 🍇 👦 | Too few by {gap} grapes. | That is correct! | Too many by {gap} grapes. | How many grapes for each friend? | |
| A river is 35 metres wide. Each stepping stone covers 5 metres. How many stones reach the other side? | line | 🐸 🪨 | Too short! We need {gap} more metres. | Spot on! The stones cross the river. | Too many! {gap} metres stick out the other side. | How many 5s fit into 35? | |
| A farmer packs 130 carrots into bags of 10. How many bags does the farmer fill? | fill | 🥕 🛍️ | The farmer needs {gap} more carrots. | The farmer fills them all. | There are {gap} extra carrots left over. | How many groups of 10 are in 130? | |
