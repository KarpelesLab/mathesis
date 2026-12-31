import { worked, t } from './types'
export default [
  worked(
    'fractions',
    1,
    '{Numerator[12/18],Denominator[12/18]}',
    t('How many pieces, and of what size?', 'Combien de parts et de quelle taille ?', '何等分したうちの何個？'),
    t(
      'Group the 18 slices into bundles of six. Twelve slices fill two bundles out of three. The numerator counts the bundles you keep, the denominator counts all equal bundles in the whole.',
      'Regroupez les 18 tranches par six. Douze tranches remplissent deux lots sur trois. Le numérateur compte les lots retenus et le dénominateur tous les lots égaux du tout.',
      '18切れを6切れずつまとめると、12切れは3組のうち2組です。分子は選んだ組の数、分母は全体を等しく分けた組の数です。',
    ),
    '12/18 = 2/3',
  ),

  worked(
    'algebra',
    2,
    '{Expand[(x+1)^2],PolynomialIdentityQ[(x+1)^2,x^2+2*x+1]}',
    t(
      'Why is the middle term doubled?',
      'Pourquoi doubler le terme du milieu ?',
      '真ん中の項が2倍になるのはなぜ？',
    ),
    t(
      'Widen a square of side x by one unit in each direction. You add two strips of area x and one corner tile. Expansion lists the pieces. The identity test checks the equality for every x.',
      'Agrandissez un carré de côté x d’une unité dans les deux directions. On ajoute deux bandes d’aire x et un coin. Le développement énumère les pièces. Le test vérifie l’égalité pour tout x.',
      '一辺 x の正方形を縦横に1ずつ広げると、面積 x の帯が2本と角の1マスが増えます。展開で部品を並べ、恒等式の判定ですべての x での一致を確認します。',
    ),
    '(x+1)^2=x^2+2x+1',
  ),
  worked(
    'logic',
    3,
    '{SatisfiableQ[x>5 && x<7],FindInstance[x>5 && x<7,{x},Integers]}',
    t('Can a train fit the gap?', 'Un train peut-il passer ?', '列車は間に入れる？'),
    t(
      'A signal clears after minute five and closes before minute seven. The first question asks if any time works. The second requests a whole minute as evidence. Only minute six fits.',
      'Un signal s’ouvre après la cinquième minute et se ferme avant la septième. La première question porte sur la possibilité de passer. La seconde demande une minute entière comme preuve. Seule la sixième convient.',
      '信号は5分過ぎに開き、7分前に閉じます。最初は通れる時刻の有無を問い、次は整数の分で具体例を探します。入るのは6分だけです。',
    ),
  ),
  worked(
    'logic',
    3,
    'SMT["(declare-const x Int)(assert (> x 5))(assert (< x 7))(check-sat)(get-value (x))"]',
    t(
      'How does a solver read the timetable?',
      'Comment un solveur lit-il l’horaire ?',
      'ソルバーは時刻表をどう読む？',
    ),
    t(
      'In SMT-LIB, declare x as a whole minute, assert the two strict limits, then ask whether they can both hold. The reply sat means they can. Requesting x gives 6. Change 7 to 6 and remove get-value to see the gap close.',
      'En SMT-LIB, déclarez une minute entière x, imposez les deux bornes strictes puis vérifiez leur compatibilité. La réponse sat confirme une solution. La valeur de x est 6. Remplacez 7 par 6 et retirez get-value pour fermer le créneau.',
      'SMT-LIBでは x を整数として宣言し、上下の制約を課し、同時に成立するか調べます。sat は解があるという意味で、x は6です。7を6に替え、get-value を外すと隙間がなくなります。',
    ),
  ),
  worked(
    'optimization',
    1,
    'Minimize[3*x+2*y,x+y>=10 && x>=4 && y>=0,{x,y},Reals]',
    t('Which mix costs least?', 'Quel mélange coûte le moins cher ?', 'いちばん安い配合は？'),
    t(
      'For ten litres, the first ingredient costs 3 per litre and the second costs 2. At least four litres must be the first. Each extra litre of it replaces a cheaper one. Buy four and six for a total of 24.',
      'Pour dix litres, les ingrédients coûtent 3 et 2 par litre. Il faut au moins quatre litres du premier. Chaque litre supplémentaire du premier remplace un litre moins cher. Achetez quatre et six pour un coût de 24.',
      '10リットル作ります。単価3の材料が最低4リットル必要で、もう一方の単価は2です。高い方を1リットル増やすたびに総額も1増えます。4と6なら費用は24です。',
    ),
  ),
]
