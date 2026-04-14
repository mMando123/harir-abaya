const fs = require('fs');
let file = 'c:/Users/activ/Desktop/wep pwd/harir-abaya/src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

const replacements = [
  [/O1O"O OOc U.O3O OUSOc U.OrU.U,USOc/g, 'عباءة مسائية مخملية'],
  [/OO_USO_/g, 'جديد'],
  [/U.O3O OUSOc/g, 'مسائية'],
  [/O1O"O OOc O U,O-OUSO O U,UU,O O3USUUSOc/g, 'عباءة الحرير الكلاسيكية'],
  [/O U,OUOO U.O"USO1O U</g, 'الأكثر مبيعاً'],
  [/UU,O O3USUUSOc/g, 'كلاسيكية'],
  [/O1O"O OOc O U,U.U\+O O3O"O O O U,U.OOOOc/g, 'عباءة المناسبات المطرزة'],
  [/O1O"O OOc O U,U.U\+O O3O"O O/g, 'عباءة المناسبات'],
  [/U.U\+O O3O"O O/g, 'مناسبات'],
  [/OU,U. U,OO1OUSU\+ U,U,O_U\^O U./g, 'طقم قطعتين للدوام'],
  [/OrOU. UUU/g, 'خصم ٢٢٪'],
  [/USU\^U.USOc/g, 'يومية'],
  [/O1O"O OOc O3U\^O_O O U.U,UUSOc/g, 'عباءة سوداء ملكية'],
  [/O-OOUS/g, 'حصري'],
  [/O1O"O OOc OrO OO O OU.OO_USOc/g, 'عباءة خضراء زمردية'],
  [/U\?O OrOOc/g, 'فاخرة'],
  [/O1O"O OOc OUO"USOc U\?O OrOOc/g, 'عباءة ذهبية فاخرة'],
  [/O1O"O OOc USU\^U.USOc OU\+USU,Oc/g, 'عباءة يومية أنيقة'],
  [/OOO"O1 O U,OU,O"/g, 'تتبع الطلب'],
  [/OO_OrU,US OU,U. O U,OU,O" U,U.O1OU\?Oc O-O U,Oc O U,O'O-U\+Oc O U,OrO OOc O"U. USOU. OO-O_USO O-O U,Oc O U,OU,O" U\?U\^O OO3U,USU.U U,O'OUOc O U,O'O-U\+./g, 'أدخلي رقم الطلب لمعرفة حالة الشحنة الخاصة بك. يتم تحديث حالة الطلب فور تسليمه لشركة الشحن.'],
  [/O3USO O3Oc O U,OOOO O1/g, 'سياسة الإرجاع'],
  [/O3USO O3Oc O U,OrO1U^O1USOc/g, 'سياسة الخصوصية'],
  [/O U,O'O1U^O O U^O U,OO-UO U./g, 'الشروط والأحكام'],
  [/O U,OO3O"U,Oc O U,O'OO"U?Oc/g, 'الأسئلة الشائعة'],
  [/OU.O OO"OO\?O O/g, 'تمت إضافة '],
  [/U,U,O3U,Oc/g, 'للسلة'],
  [/OU.O\? OO²O U,Oc/g, 'تمت إزالة '],
  [/U.U\+ O U,U.U?O_U,Oc/g, 'من المفضلة'],
  [/U,U,U.U?O_U,Oc \♡/g, 'للمفضلة ♡'],
  [/U.OU,U^O"/g, 'مطلوب'],
  [/O1U,U. U?USO1 O1O-USO-/g, 'رقم غير صحيح'],
  [/O-O_O OrOO O U?US OU+O'O O O?U.U,USOc O U,O_U?O /g, 'حدث خطأ في إنشاء عملية الدفع'],
  [/OrOO O U?US O U,OOO1O U, O"OrO O_U. O U,O_U?O . OOUO_US U.U\+ OOO1O U, O U,OU+OO1U+O./g, 'خطأ في الاتصال بخادم الدفع. تأكدي من اتصال الإنترنت.'],
  [/O'UO1O U,OO3U^U,U U.U\+ O-O1USO1! 🎉/g, 'شكراً لتسوقك من حرير! 🎉'],
];

for(const [reg, rep] of replacements) {
    content = content.replace(reg, rep);
}
fs.writeFileSync(file, content, 'utf8');
