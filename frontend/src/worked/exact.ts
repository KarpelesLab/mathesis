import { worked, t } from './types'

export default [
  worked(
    'continued',
    1,
    '{Floor[-7/3],Round[-7/3],IntegerPart[-7/3],FractionalPart[-7/3]}',
    t('What happens below zero?', 'Que se passe-t-il sous zéro ?', '負の数ではどうなる？'),
    t(
      'Place −7/3 between −3 and −2. Its floor is the lower tick, −3. The nearest tick is −2. Removing the fraction also leaves −2, because truncation moves toward zero. The signed fraction left over is −1/3.',
      'Plaçons −7/3 entre −3 et −2. Le plancher est la graduation inférieure, −3. La plus proche est −2. En retirant la fraction, on obtient aussi −2, car on tronque vers zéro. La partie fractionnaire signée est −1/3.',
      '−7/3 は −3 と −2 の間です。床関数では下の目盛り −3、四捨五入では近い方の −2 になります。整数部分はゼロに向かって切り捨てるので −2、残る小数部分は −1/3 です。',
    ),
    '-7/3=-2-1/3',
  ),
  worked(
    'exact',
    1,
    '{IntegerRootRem[28,3],Power[3,3],Power[4,3]}',
    t('How big a cube can 28 blocks build?', 'Quel cube former avec 28 blocs ?', '28 個の積み木で作れる立方体は？'),
    t(
      'Stack three layers of nine. You have used 27 blocks and one remains. A fourth block along each edge would require 64. IntegerRootRem returns the largest fitting edge and the leftover count. Power checks the two volumes.',
      'Empilons trois couches de neuf. On utilise 27 blocs, il en reste un. Quatre par arête en demanderaient 64. IntegerRootRem donne la plus grande arête possible et le reste. Power vérifie les volumes.',
      '9 個ずつ 3 段重ねると 27 個使って 1 個余ります。一辺 4 個なら 64 個必要です。IntegerRootRem は作れる最大の一辺と余りを返し、Power で二つの体積を確認できます。',
    ),
    '3^3+1=28<4^3',
  ),
  worked(
    'exact',
    2,
    '{Sign[3-4],Sign[3-3],Sign[4-3]}',
    t('Which side has room?', 'De quel côté reste-t-il de la place ?', 'どちらに余裕がある？'),
    t(
      'Subtract the opening width from the object width. A negative difference means room to spare, zero means contact and a positive difference means the object is too wide. Sign reports −1, 0 and 1 for these three cases.',
      'Retranchons la largeur de l’ouverture de celle de l’objet. Une différence négative laisse du jeu, zéro indique un contact et une différence positive un objet trop large. Sign donne respectivement −1, 0 et 1.',
      '物の幅から開口部の幅を引きます。負なら余裕があり、ゼロならぴったり、正なら物が大きすぎます。Sign は順に −1、0、1 を返します。',
    ),
  ),
  worked(
    'decimal',
    1,
    '{ScientificForm[12345,5],EngineeringForm[12345,5]}',
    t('Why move the decimal point?', 'Pourquoi déplacer la virgule ?', '小数点を動かす理由は？'),
    t(
      'Both displays preserve 12,345. Scientific notation puts one digit before the point. Engineering notation chooses an exponent divisible by three, so 12,345 metres reads naturally as 12.345 kilometres. The final argument keeps five significant digits.',
      'Les deux écritures conservent 12 345. La notation scientifique place un chiffre avant la virgule. La notation ingénieur impose un exposant multiple de trois. Ainsi 12 345 mètres se lisent 12,345 kilomètres. Le dernier argument conserve cinq chiffres significatifs.',
      'どちらも 12,345 を表します。科学表記では整数部が 1 桁、工学表記では指数が 3 の倍数になります。12,345 メートルを 12.345 キロメートルと読みやすく表せます。最後の引数で有効 5 桁を保ちます。',
    ),
    '1.2345\\times10^4=12.345\\times10^3',
  ),
]
