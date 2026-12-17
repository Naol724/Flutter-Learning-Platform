// Official 30-Day Flutter Development Challenge curriculum.
// 5 phases x 6 learning days (Monday-Saturday). Sunday is a rest day.
// Every day contains: instructions, notes, questions (quiz), assignment.
// Video slots are intentionally left empty for the admin to add verified
// YouTube resources (never invent video links).

const doc = (title, url) => ({ title, url, type: 'documentation' });

const DART_DOCS = doc('Dart language tour', 'https://dart.dev/guides/language/language-tour');
const FLUTTER_DOCS = doc('Flutter documentation', 'https://docs.flutter.dev/');
const WIDGETS_DOCS = doc('Widget catalog', 'https://docs.flutter.dev/ui/widgets');
const COOKBOOK = doc('Flutter cookbook', 'https://docs.flutter.dev/cookbook');

const q = (question, options, correctAnswer, explanation) => ({
  question, options, correctAnswer, explanation, points: 1
});

const phases = [
  {
    number: 1,
    title: 'Dart and Flutter Foundations',
    description: 'Days 1-6: Dart basics, core programming concepts, and your first Flutter widgets.',
    startDay: 1,
    endDay: 6,
    color: '#10B981'
  },
  {
    number: 2,
    title: 'Real Mobile Application Development',
    description: 'Days 7-12: Navigation, forms, state management, local storage, and a Task Management App.',
    startDay: 7,
    endDay: 12,
    color: '#F59E0B'
  },
  {
    number: 3,
    title: 'Backend Integration and Full-Stack Development',
    description: 'Days 13-18: HTTP, REST APIs, authentication, Node.js/Express, databases, and a Full-Stack E-Commerce App.',
    startDay: 13,
    endDay: 18,
    color: '#3B82F6'
  },
  {
    number: 4,
    title: 'Advanced Flutter and Professional Development',
    description: 'Days 19-24: Clean architecture, testing, performance, release builds, and professional workflows.',
    startDay: 19,
    endDay: 24,
    color: '#8B5CF6'
  },
  {
    number: 5,
    title: 'Final Project and Portfolio',
    description: 'Days 25-30: Plan, build, test, and present your final Flutter portfolio project.',
    startDay: 25,
    endDay: 30,
    color: '#EF4444'
  }
];

const days = [
  // ============ PHASE 1: Dart and Flutter Foundations ============
  {
    phase: 1, day: 1,
    title: 'Dart Variables, Data Types, Operators, and Conditions',
    summary: 'Learn Dart variables, built-in types, operators, and if/else control flow.',
    instructions: `Welcome to Day 1 of the 30-Day Flutter Challenge!

Learning objectives:
- Declare variables with var, final, and const
- Understand int, double, String, bool, and List/Map basics
- Use arithmetic, comparison, and logical operators
- Write if/else and ternary conditions

Step-by-step:
1. Install Dart SDK (or use dartpad.dev in your browser).
2. Create a file main.dart and run it with: dart main.dart
3. Declare variables of each type and print them.
4. Write a program that checks if a number is positive, negative, or zero.
5. Practice string interpolation: print('Score: $score')`,
    notes: `Key concepts:
- var infers the type; final = assign once; const = compile-time constant.
- num covers int and double. String interpolation uses $variable or \${expression}.
- == compares values; identical() compares identity.

Example:
int age = 20;
String name = 'Abel';
double gpa = 3.8;
bool isStudent = true;
print('$name is $age years old with GPA $gpa');

Common mistakes:
- Using = (assignment) instead of == (comparison) in conditions.
- Forgetting that final variables cannot be reassigned.
- String + int without interpolation causes a type error.`,
    questions: [
      q('Which keyword declares a variable whose value cannot be reassigned but may be initialized at runtime?',
        ['var', 'final', 'const', 'static'], 1,
        'final allows runtime initialization but no reassignment; const requires a compile-time constant.'),
      q('What is the output of print(7 ~/ 2)?',
        ['3.5', '3', '4', '3.0'], 1,
        '~/ is integer division in Dart, truncating the decimal part.'),
      q('Which operator checks whether two values are identical (same object)?',
        ['==', '===', 'identical()', 'is'], 2,
        'identical() tests object identity; == tests equality.'),
      q('What does the expression "Score: ${score * 2}" produce if score is 5?',
        ['Score: ${score * 2}', 'Score: 10', 'Score: score * 2', 'Error'], 1,
        '${...} evaluates the expression inside; score * 2 = 10.')
    ],
    assignment: `Build a Dart console program "student_report.dart" that:
1. Stores a student name (String), age (int), and GPA (double).
2. Prints a formatted report using string interpolation.
3. Uses if/else to print "Honors" if GPA >= 3.5, "Pass" if >= 2.0, else "Needs improvement".
4. Uses a for loop to print the multiplication table of the student\'s age modulo 10 + 1.

Submit: the .dart file or a GitHub link plus a screenshot of the output.`,
    gradingCriteria: 'Correct variable types, working conditions, loop output, clean readable code.',
    resources: [DART_DOCS]
  },
  {
    phase: 1, day: 2,
    title: 'Functions, Loops, Lists, Maps, Classes, and Objects',
    summary: 'Functions with parameters and return values, loop types, collections, and OOP basics.',
    instructions: `Day 2 objectives:
- Write functions with positional, named, and optional parameters
- Use for, while, and for-in loops
- Work with List and Map collections
- Create classes with fields, constructors, and methods

Steps:
1. Write a function calculateGrade(score) that returns a letter grade.
2. Create a list of 5 student names and print each with for-in.
3. Create a Map<String, int> of subject->score and print total.
4. Define a class Student with name, age, and a method introduce().
5. Create two Student objects and call introduce() on each.`,
    notes: `Key concepts:
- Functions: int add(int a, int b) => a + b; (arrow syntax for one-liners)
- Named params: void greet({required String name, int times = 1})
- List<int> scores = [90, 85, 78]; scores.add(92);
- Map<String, int> grades = {'Math': 90, 'CS': 95};
- Class: class Student { String name; Student(this.name); void hi() {...} }

Common mistakes:
- Forgetting return types or return statements.
- Confusing List (ordered) with Map (key-value).
- Missing required keyword on named parameters.`,
    questions: [
      q('Which loop is best when you know exactly how many iterations you need?',
        ['while', 'do-while', 'for', 'for-in'], 2,
        'A classic for loop gives explicit control over the iteration count.'),
      q('How do you declare a function with a named required parameter in Dart?',
        ['void f(String name)', 'void f({required String name})', 'void f(String? name)', 'void f([String name])'], 1,
        'Named parameters go inside {} and can be marked required.'),
      q('What is the correct way to access a value in a Dart Map by key?',
        ['map.key', 'map[key]', 'map.get(key)', 'Both map[key] and map.get(key) work'], 3,
        'map[key] returns null if absent; map.get(key) is the explicit getter.'),
      q('In Dart, what does this.name inside a constructor do?',
        ['Declares a field', 'Initializes the name field with the parameter', 'Calls a method', 'Creates a getter'], 1,
        'Student(this.name) is shorthand for initializing the field from the parameter.'),
      q('Which collection preserves insertion order and allows duplicate values?',
        ['Set', 'Map', 'List', 'Queue only'], 2,
        'List is ordered and permits duplicates; Set forbids duplicates.')
    ],
    assignment: `Create "library_app.dart" — a mini library system:
1. Class Book with title, author, and isAvailable.
2. A List<Book> of 3 books; a function borrowBook(title) that marks it unavailable.
3. A Map<String, List<Book>> catalog by genre.
4. Print all available books grouped by genre.

Submit the .dart file and a run screenshot via GitHub link.`,
    gradingCriteria: 'Working classes, collections used correctly, functions return expected values.',
    resources: [DART_DOCS]
  },
  {
    phase: 1, day: 3,
    title: 'Null Safety, Constructors, Inheritance, Async/Await',
    summary: 'Dart null safety, constructor types, class inheritance, and asynchronous programming.',
    instructions: `Day 3 objectives:
- Understand null safety (?, !, ??, ?.)
- Use default, named, and factory constructors
- Implement inheritance with extends and super
- Write async/await code with Futures

Steps:
1. Declare nullable vs non-nullable variables and practice ?? and ?..
2. Create a class with a named constructor and a factory constructor.
3. Create a subclass that extends a parent class and calls super().
4. Write an async function that simulates fetching data after a delay.
5. Use await and .then() to handle the result.`,
    notes: `Key concepts:
- String? name = null; — nullable type
- name ?? 'Guest' — null-aware default
- name!.length — force unwrap (use carefully!)
- class Point { final x, y; const Point(this.x, this.y); }
- class Circle extends Shape { Circle() : super('circle'); }
- Future<String> fetchData() async { await Future.delayed(...); return 'data'; }

Common mistakes:
- Overusing ! which crashes on null.
- Forgetting async keyword before await usage.
- Not handling errors with try/catch around await.`,
    questions: [
      q('What does the ?? operator do in Dart?',
        ['Assigns null', 'Returns left side if not null, otherwise right side', 'Compares equality', 'Throws an error'], 1,
        '?? is the null-aware fallback operator.'),
      q('Which constructor type can return an existing or new instance?',
        ['Default', 'Named', 'Factory', 'Const'], 2,
        'Factory constructors control instantiation and can return cached instances.'),
      q('What keyword marks a function that returns a Future?',
        ['await', 'async', 'future', 'sync'], 1,
        'async marks the function; await pauses inside it.'),
      q('What happens if you use ! on a null value?',
        ['Returns null', 'Throws a runtime error', 'Returns 0', 'Nothing'], 1,
        'The ! operator force-unwraps and throws if the value is null.'),
      q('In inheritance, what does super() do?',
        ['Creates a new object', 'Calls the parent class constructor', 'Overrides a method', 'Returns self'], 1,
        'super() invokes the superclass constructor.')
    ],
    assignment: `Build "task_manager.dart":
1. Class Task with title, isDone, priority; constructors including a named "highPriority".
2. Class TaskManager extends a base class Loggable that prints actions.
3. Async function loadTasks() that returns a Future<List<Task>> after a simulated delay.
4. Practice null safety: tasks may be null; use ?? and ?. safely.

Submit file + output screenshot.`,
    gradingCriteria: 'Correct null-safety usage, working constructors, inheritance, async/await flow.',
    resources: [DART_DOCS]
  },
  {
    phase: 1, day: 4,
    title: 'Flutter Installation, Project Structure, Widget Tree, MaterialApp, Scaffold',
    summary: 'Install Flutter, understand project structure, widget tree, MaterialApp and Scaffold.',
    instructions: `Day 4 objectives:
- Install Flutter SDK and set up your first project
- Understand the Flutter project folder structure
- Learn what widgets are and the widget tree concept
- Build a MaterialApp with a Scaffold

Steps:
1. Install Flutter SDK (flutter.dev/docs/get-started/install) or use an existing setup.
2. Run: flutter create my_first_app
3. Open lib/main.dart and find runApp(MyApp()).
4. Replace the body with a MaterialApp > Scaffold > AppBar + Center(Text).
5. Run on Chrome (flutter run -d chrome) or an emulator/device.
6. Explore the project folders: lib/, android/, ios/, test/.`,
    notes: `Key concepts:
- Everything in Flutter is a widget (UI building blocks).
- Widget tree: parent-child composition — MaterialApp > Scaffold > Column > Text.
- StatelessWidget: immutable, build() only. StatefulWidget: has State object.
- MaterialApp provides theme, navigation, localization.
- Scaffold gives app bar, body, FAB structure.

Project structure:
- lib/main.dart — entry point
- lib/ screens/, widgets/, models/ — organize your code
- pubspec.yaml — dependencies
- android/, ios/, web/ — platform folders

Common mistakes:
- Editing files outside lib/ unnecessarily.
- Nesting too deeply instead of extracting widgets.`,
    questions: [
      q('What is the root widget typically used in a Flutter app?',
        ['Scaffold', 'MaterialApp', 'Container', 'Column'], 1,
        'MaterialApp configures the app; Scaffold structures each screen.'),
      q('Which file is the entry point of a Flutter app?',
        ['pubspec.yaml', 'main.dart', 'index.html', 'App.java'], 1,
        'lib/main.dart contains main() and runApp().'),
      q('What is a widget?',
        ['A native platform view', 'An immutable UI building block', 'A database model', 'A network request'], 1,
        'Widgets describe UI; everything visible is composed of widgets.'),
      q('Which command creates a new Flutter project?',
        ['flutter new', 'flutter create', 'flutter init', 'flutter start'], 1,
        'flutter create <name> scaffolds a project.'),
      q('What does Scaffold provide?',
        ['State management', 'App bar, body, FAB layout structure', 'Database access', 'HTTP client'], 1,
        'Scaffold is a layout skeleton for Material screens.')
    ],
    assignment: `Create a Flutter app "portfolio_card":
1. flutter create portfolio_card
2. Build a MaterialApp with a Scaffold, an AppBar titled "My Portfolio", and a centered Card showing your name, role, and 3 skill chips.
3. Screenshot the running app (web or mobile).

Submit GitHub link + screenshot.`,
    gradingCriteria: 'App runs, MaterialApp/Scaffold used correctly, clean widget structure.',
    resources: [FLUTTER_DOCS, WIDGETS_DOCS]
  },
  {
    phase: 1, day: 5,
    title: 'StatelessWidget, StatefulWidget, Row, Column, Stack, Container, ListView',
    summary: 'Core widgets: stateless vs stateful, layout widgets, and scrollable lists.',
    instructions: `Day 5 objectives:
- Distinguish StatelessWidget and StatefulWidget
- Lay out UI with Row, Column, Stack, Container
- Build scrollable lists with ListView
- Use setState for simple state changes

Steps:
1. Create a StatelessWidget ProfileCard with name and bio.
2. Convert it to StatefulWidget and add a "Follow" button toggling text.
3. Build a Row of 3 icon buttons and a Column of text.
4. Create a Stack with an image background and a positioned badge.
5. Build a ListView of 10 ListTiles and run the app.`,
    notes: `Key concepts:
- StatelessWidget: final fields, const constructor, single build().
- StatefulWidget: createState() -> State<T> with setState() for rebuilds.
- Row/Column: mainAxisAlignment, crossAxisAlignment control layout.
- Stack + Positioned for overlapping widgets.
- Container: padding, margin, decoration (BoxDecoration, borderRadius).
- ListView.builder for long lists (lazy building).

Common mistakes:
- Calling setState in initState before mount.
- Unbounded height inside Column/Row -> use Expanded/Flexible.
- Missing keys in lists causes state bugs.`,
    questions: [
      q('When should you use StatefulWidget?',
        ['Always', 'When the UI depends on mutable state', 'For static text only', 'Never'], 1,
        'StatefulWidget is for UI that changes over time via setState.'),
      q('Which widget lays out children in a horizontal line?',
        ['Column', 'Row', 'Stack', 'ListView'], 1,
        'Row = horizontal; Column = vertical.'),
      q('What does setState() do?',
        ['Saves to database', 'Marks the widget dirty and triggers rebuild', 'Navigates to a screen', 'Stops the app'], 1,
        'setState notifies the framework to rebuild the widget.'),
      q('Which widget is best for a scrollable list of many items?',
        ['Column', 'ListView.builder', 'Stack', 'GridView only'], 1,
        'ListView.builder builds items lazily as they scroll into view.'),
      q('How do you make a Container rounded?',
        ['borderRadius property', 'BoxDecoration with borderRadius', 'ClipRRect only', 'shape: circle'], 1,
        'decoration: BoxDecoration(borderRadius: BorderRadius.circular(12))')
    ],
    assignment: `Extend "portfolio_card" into a mini profile app:
1. StatefulWidget home screen with a header (avatar circle + name).
2. A Row of 3 stat boxes (projects, followers, rating).
3. A ListView of 5 skill items with icons.
4. A "dark mode" toggle button switching background color via setState.

Submit GitHub link + screenshots (light and dark).`,
    gradingCriteria: 'Correct widget choices, working setState toggle, responsive layout.',
    resources: [FLUTTER_DOCS, WIDGETS_DOCS]
  },
  {
    phase: 1, day: 6,
    title: 'TextField, Buttons, Images, Themes, Reusable Widgets, Responsive UI — Project: Multi-screen Mobile Dashboard',
    summary: 'Forms and input, buttons, images, theming, reusable components, responsive design. Day 6 project: Multi-screen Mobile Dashboard.',
    instructions: `Day 6 objectives:
- Use TextField/TextFormField with controllers and validation
- Buttons: ElevatedButton, TextButton, IconButton
- Display images (Image.network, Image.asset)
- Define a ThemeData and reusable custom widgets
- Make UI responsive with MediaQuery/LayoutBuilder

Project: Multi-screen Mobile Dashboard
1. Plan 3 screens: Home (stats cards), Profile (form), Settings (toggles).
2. Home: greeting header, 2x2 grid of stat cards, bottom nav bar.
3. Profile: TextFields for name/email with validation, save button.
4. Settings: SwitchListTiles for notifications/dark mode.
5. Extract repeated widgets (StatCard, SectionHeader) into separate widget classes.
6. Test on a narrow phone and a tablet/web viewport.`,
    notes: `Key concepts:
- TextEditingController: controller.text, listener, dispose() it!
- TextFormField + Form + GlobalKey<FormState> for validation.
- ThemeData: ColorScheme, textTheme — apply via MaterialApp(theme:).
- Custom widgets: small classes with build() keep code DRY.
- MediaQuery.of(context).size.width for breakpoints; LayoutBuilder for constraints.

Common mistakes:
- Not disposing controllers -> memory leaks.
- Hardcoding pixel sizes instead of responsive values.
- Duplicating widget code instead of extracting components.`,
    questions: [
      q('Why must TextEditingController be disposed?',
        ['To save memory / avoid leaks', 'To clear the text', 'Required by the framework', 'To validate input'], 0,
        'Controllers hold listeners/resources; dispose() in State.dispose() prevents leaks.'),
      q('Which widget validates input inside a Form?',
        ['TextField', 'TextFormField', 'EditableText only', 'InputDecorator'], 1,
        'TextFormField has a validator parameter and integrates with Form.'),
      q('How do you access screen size for responsive layouts?',
        ['context.width', 'MediaQuery.of(context).size', 'Get.width()', 'window.innerWidth'], 1,
        'MediaQuery provides size, padding, and device pixel ratio.'),
      q('What is the benefit of extracting a custom widget?',
        ['Faster rendering', 'Reusability and maintainability', 'Required for state', 'Reduces pubspec'], 1,
        'Custom widgets encapsulate UI for reuse across screens.'),
      q('Where do you define app-wide colors/fonts?',
        ['In each widget', 'ThemeData passed to MaterialApp', 'pubspec.yaml only', 'main() function'], 1,
        'MaterialApp(theme: ThemeData(...)) applies globally.')
    ],
    assignment: `Complete the Multi-screen Mobile Dashboard project:
Requirements:
- 3 screens with bottom navigation
- Home: 4 stat cards + welcome header
- Profile: validated form (name required, email format)
- Settings: 2 working toggles
- At least 2 custom reusable widgets
- Responsive on mobile + web widths

Submit GitHub repo link, APK or web build screenshot, and a short README describing features.`,
    gradingCriteria: 'All screens functional, validation works, custom widgets reused, responsive layout.',
    resources: [FLUTTER_DOCS, WIDGETS_DOCS, COOKBOOK]
  },

  // ============ PHASE 2: Real Mobile Application Development ============
  {
    phase: 2, day: 7,
    title: 'Navigation, Navigator, Named Routes, GoRouter',
    summary: 'Screen navigation: imperative Navigator, named routes, and declarative GoRouter.',
    instructions: `Day 7 objectives:
- Push/pop screens with Navigator
- Define named routes in MaterialApp
- Pass data between screens
- Use go_router for declarative routing (paths, params, bottom nav)

Steps:
1. In your dashboard app, convert bottom-nav switching to named routes.
2. Create a details screen reachable via Navigator.push with arguments.
3. Add go_router dependency and define routes: /home, /profile, /settings.
4. Use GoRouterState.of(context).pathParameters for dynamic segments.
5. Implement a StatefulShellRoute or simple bottom nav with GoRouter.`,
    notes: `Key concepts:
- Navigator.push(context, MaterialPageRoute(builder: ...))
- Navigator.pushNamed(context, '/details', arguments: obj)
- ModalRoute.of(context)!.settings.arguments to read args.
- go_router: GoRouter(routes: [GoRoute(path: '/x', builder: ...)])
- context.go('/path'), context.push('/path') for navigation.

Common mistakes:
- Mixing Navigator and go_router inconsistently.
- Forgetting to pop before navigating away.
- Losing state when switching tabs (use StatefulShellRoute or IndexedStack).`,
    questions: [
      q('Which method pushes a new screen onto the navigation stack?',
        ['Navigator.pop', 'Navigator.push', 'Navigator.replace', 'Navigator.remove'], 1,
        'push adds a route; pop removes the top route.'),
      q('How do you read arguments in a named-route screen?',
        ['context.arguments', 'ModalRoute.of(context)!.settings.arguments', 'route.params', 'GoRouter.of(context).args'], 1,
        'Named routes pass data via RouteSettings.arguments.'),
      q('What does go_router provide over Navigator?',
        ['Faster animations', 'Declarative URL-based routing', 'State management', 'Database access'], 1,
        'go_router maps URL paths to screens declaratively.'),
      q('Which widget preserves state across bottom-nav tab switches?',
        ['Navigator only', 'IndexedStack or StatefulShellRoute', 'ListView', 'Container'], 1,
        'IndexedStack keeps all children in the tree, preserving state.')
    ],
    assignment: `Refactor your Day 6 dashboard to use go_router:
1. Routes: /dashboard (home), /profile, /settings, /details/:id
2. Bottom nav switches routes declaratively.
3. A "View details" button on a stat card navigates to /details/1 showing day stats.
4. Browser back button works correctly on web.

Submit updated GitHub link + screen recording or screenshots.`,
    gradingCriteria: 'All routes work, params passed correctly, state preserved on tab switch.',
    resources: [FLUTTER_DOCS, COOKBOOK]
  },
  {
    phase: 2, day: 8,
    title: 'Forms, TextEditingController, and Validation',
    summary: 'Professional forms: controllers, validation rules, error messages, and form submission.',
    instructions: `Day 8 objectives:
- Master TextEditingController lifecycle
- Build validated forms with Form + TextFormField
- Custom validators and error text
- Submit forms and show feedback (SnackBar/dialog)

Steps:
1. Build a registration form: name, email, password, confirm password.
2. Validators: name required min 2 chars; email regex; password min 6; passwords must match.
3. On submit: validate, show loading state, then success SnackBar.
4. Clear controllers after successful submit.
5. Add obscureText toggle for password visibility.`,
    notes: `Key concepts:
- final _nameCtrl = TextEditingController(); dispose in dispose().
- Form(key: _formKey); _formKey.currentState!.validate()
- validator: (v) => v == null || v.isEmpty ? 'Required' : null
- obscureText + suffixIcon visibility toggle.
- AutovalidateMode.onUserInteraction for live feedback.

Common mistakes:
- Not disposing controllers.
- Validating only on submit when live feedback expected.
- Comparing passwords without trimming whitespace.`,
    questions: [
      q('What triggers Form validation?',
        ['formKey.currentState.validate()', 'setState()', 'onChanged only', 'build()'], 0,
        'You call validate() on the FormState via the GlobalKey.'),
      q('Where should TextEditingController be disposed?',
        ['In build()', 'In State.dispose()', 'Never', 'In initState()'], 1,
        'dispose() releases controller resources when the State is removed.'),
      q('How do you obscure password text?',
        ['obscureText: true', 'secure: true', 'hidden: true', 'mask: true'], 0,
        'TextField/TextFormField obscureText hides input.'),
      q('What does AutovalidateMode.onUserInteraction do?',
        ['Validates on submit', 'Validates as the user types', 'Disables validation', 'Validates on focus loss only'], 1,
        'It revalidates fields automatically during interaction.')
    ],
    assignment: `Build "event_registration" form screen:
1. Fields: full name, email, phone, event dropdown, notes.
2. All fields validated with specific error messages.
3. Submit shows a confirmation dialog; on confirm, show success and reset form.
4. Phone validator accepts only digits and +.

Submit GitHub link + screenshots of error and success states.`,
    gradingCriteria: 'All validators work, errors display correctly, form resets after submit.',
    resources: [FLUTTER_DOCS, COOKBOOK]
  },
  {
    phase: 2, day: 9,
    title: 'setState and State Management Fundamentals',
    summary: 'Ephemeral vs app state, lifting state up, setState patterns, and when to move beyond it.',
    instructions: `Day 9 objectives:
- Understand ephemeral (local) vs app-level state
- Lift state up to common ancestor
- Pass callbacks down to update parent state
- Identify when setState is no longer enough

Steps:
1. In your app, create a counter/todo demo: parent holds List<Todo>, child adds items via callback.
2. Convert a deeply nested widget to receive state from ancestor.
3. Add a "completed" filter that lives in the parent.
4. Write down (in README) 3 cases where you would need a state management solution.`,
    notes: `Key concepts:
- Ephemeral state: selection, animation, form fields -> setState OK.
- App state: cart, user profile, theme -> needs lifting or a solution.
- Lifting state up: move data + callbacks to common parent.
- Callback pattern: parent passes void Function(T item) onAdd to child.
- setState rebuilds the whole widget subtree — keep it small.

Common mistakes:
- setState in wrong widget (state lives too low).
- Mutating lists without setState (no rebuild).
- Prop drilling many levels -> consider a state solution.`,
    questions: [
      q('What is ephemeral state?',
        ['User login data', 'Short-lived UI state like selection or animation', 'Database content', 'Server config'], 1,
        'Ephemeral state is local, temporary UI state.'),
      q('How do you update parent state from a child widget?',
        ['setState in child only', 'Pass a callback from parent to child', 'Use a global variable', 'Navigator arguments'], 1,
        'Callbacks let children notify parents to call setState.'),
      q('When should you consider a state management package?',
        ['Always on day 1', 'When state is shared across many widgets', 'Never', 'Only for games'], 1,
        'Shared app state across distant widgets motivates Riverpod/Provider/etc.'),
      q('What happens if you mutate a list without setState?',
        ['UI updates automatically', 'No rebuild occurs', 'App crashes', 'List becomes immutable'], 1,
        'Flutter only rebuilds when setState (or state mgmt) notifies it.')
    ],
    assignment: `Build "shopping_cart" demo:
1. Parent CartScreen holds List<CartItem> and total.
2. ProductList child calls onAdd(item) callback.
3. CartBadge child shows item count.
4. Filter chips (All / Veg / Non-veg) filter products, state in parent.

Submit GitHub link + demo GIF/screenshots.`,
    gradingCriteria: 'State lifted correctly, callbacks work, no setState anti-patterns.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 2, day: 10,
    title: 'Riverpod, Providers, and State Updates',
    summary: 'Declarative state management with Riverpod: providers, ConsumerWidget, state notifiers.',
    instructions: `Day 10 objectives:
- Add flutter_riverpod and wrap app in ProviderScope
- Create StateProvider/StateNotifierProvider/NotifierProvider
- Read and watch providers in ConsumerWidget/ConsumerStatefulWidget
- Update state immutably from UI and logic

Steps:
1. Add flutter_riverpod to pubspec; wrap MaterialApp in ProviderScope.
2. Create a counterProvider (StateProvider<int>) and display it on home.
3. Create a todoListProvider as a StateNotifier<List<Todo>> with add/toggle/delete.
4. Build TodoList UI with Consumer widget; add items via a dialog.
5. Refactor your cart demo to use Riverpod instead of callbacks.`,
    notes: `Key concepts:
- ProviderScope at app root.
- ref.watch(provider) in build — rebuilds on change.
- ref.read(provider.notifier).state++ for mutations.
- StateNotifier: class with state + methods; provider exposes it.
- Keep providers near the feature; override for tests.

Common mistakes:
- Using ref.read inside build (won't rebuild).
- Mutating state objects in place instead of replacing.
- Creating providers inside build methods.`,
    questions: [
      q('Which widget rebuilds when a provider changes?',
        ['StatelessWidget with ref.read', 'ConsumerWidget/Consumer using ref.watch', 'Any widget automatically', 'Only StatefulWidget'], 1,
        'ref.watch subscribes the widget to provider changes.'),
      q('What is ProviderScope?',
        ['A widget', 'The root container that stores all providers', 'A database', 'A route'], 1,
        'ProviderScope must wrap the app to host the provider container.'),
      q('How do you update a StateNotifier state?',
        ['state.field = x', 'state = newValue (immutable update)', 'notifyListeners()', 'setState()'], 1,
        'State is replaced immutably; never mutate in place.'),
      q('ref.read vs ref.watch?',
        ['Same', 'read = one-time value; watch = subscribe to changes', 'read is faster', 'watch is deprecated'], 1,
        'Use watch in build, read for callbacks/one-off access.')
    ],
    assignment: `Convert your Task Management app (from Phase 1 project) to Riverpod:
1. Tasks stored in a StateNotifierProvider.
2. Add, toggle-complete, delete, search tasks.
3. Filter chips (All/Active/Done) via a separate provider.
4. Persist nothing yet — local state only.

Submit GitHub link + screenshots.`,
    gradingCriteria: 'Providers correctly defined, UI rebuilds on state change, clean separation.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 2, day: 11,
    title: 'SharedPreferences, SQLite, and Local Storage',
    summary: 'Persist data locally: SharedPreferences for key-value, SQLite (sqflite/drift) for structured data.',
    instructions: `Day 11 objectives:
- Save simple data with shared_preferences
- Store structured data with sqflite or drift
- Load data on app start and save on changes
- Choose the right storage for the job

Steps:
1. Add shared_preferences; save/load a theme mode and user name.
2. Add sqflite (or drift); create a tasks table (id, title, done, createdAt).
3. Implement CRUD: insert, query all, update done, delete.
4. Wire your Riverpod todo app to load/save from SQLite.
5. Verify data survives app restart.`,
    notes: `Key concepts:
- SharedPreferences: key-value, strings/ints/bools/lists. Async get/set.
- sqflite: openDatabase, rawQuery/insert/update/delete, version + onUpgrade.
- drift: type-safe SQLite with generated code (more setup).
- Always await storage calls; handle first-run (no data).

When to use which:
- Preferences/settings -> SharedPreferences.
- Relational/structured data -> SQLite/drift.
- Sensitive data -> flutter_secure_storage instead.`,
    questions: [
      q('Which package stores simple key-value preferences?',
        ['sqflite', 'shared_preferences', 'http', 'path_provider'], 1,
        'shared_preferences is for lightweight key-value persistence.'),
      q('When should you use SQLite over SharedPreferences?',
        ['Always', 'For structured relational data needing queries', 'For theme settings', 'Never'], 1,
        'SQLite suits tables with relationships and queries.'),
      q('What must you handle on first app run with sqflite?',
        ['Database already exists', 'Database creation via onCreate', 'Encryption', 'Network sync'], 1,
        'onCreate runs when the DB file doesn\'t exist yet.'),
      q('Are SharedPreferences reads synchronous?',
        ['Yes always', 'No — they return Futures', 'Only on Android', 'Only for strings'], 1,
        'All shared_preferences operations are async.')
    ],
    assignment: `Finish the Task Management App project:
1. Tasks persist in SQLite across restarts.
2. Search box filters tasks by title (in-memory filter OK).
3. Filter by All/Active/Completed.
4. Swipe-to-delete with confirmation.
5. Empty state view when no tasks.

Submit GitHub link + APK/screenshot showing persistence after restart.`,
    gradingCriteria: 'CRUD works, data persists, search/filter functional, clean architecture.',
    resources: [FLUTTER_DOCS, COOKBOOK]
  },
  {
    phase: 2, day: 12,
    title: 'Loading, Error and Empty States, Debugging — Project: Task Management App Complete',
    summary: 'Professional UX states: loading, error, empty. Debugging tools. Complete the Task Management App.',
    instructions: `Day 12 objectives:
- Show loading indicators during async work
- Handle and display errors gracefully
- Design empty states that guide users
- Debug with DevTools, breakpoints, and logs
- Complete and polish the Task Management App

Project completion checklist:
1. Loading spinner while tasks load from DB.
2. Error banner with retry button if DB fails.
3. Friendly empty state (icon + message + CTA).
4. Pull-to-refresh on the task list.
5. Debug pass: fix all console errors, test edge cases (empty title, very long titles).`,
    notes: `Key concepts:
- AsyncValue patterns: when(data), when(error), when(loading) in Riverpod.
- try/catch around awaits; show user-friendly messages, log details.
- Empty state: icon + headline + subtext + action button.
- DevTools: Flutter inspector, performance overlay, memory.
- Debug: breakpoints, debugPrint, assert, flutter logs.

Common mistakes:
- Showing spinners forever on error.
- Swallowing errors silently.
- Forgetting loading state on first frame.`,
    questions: [
      q('Which Riverpod widget handles loading/error/data states?',
        ['FutureBuilder only', 'AsyncValue / .when()', 'StreamBuilder', 'ValueListenableBuilder'], 1,
        'AsyncValue.when gives exhaustive state handling.'),
      q('What should an empty state contain?',
        ['Just a spinner', 'Icon, message, and ideally a call-to-action', 'Raw error text', 'Nothing'], 1,
        'Empty states guide users on what to do next.'),
      q('Which tool inspects the widget tree visually?',
        ['Android Studio only', 'Flutter DevTools inspector', 'Chrome DevTools', 'Xcode only'], 1,
        'DevTools inspector shows the live widget tree.'),
      q('What does debugPrint do differently from print?',
        ['Nothing', 'Throttles output in debug mode', 'Works in release', 'Sends to server'], 1,
        'debugPrint avoids overwhelming the console in debug builds.')
    ],
    assignment: `Submit the completed Task Management App:
Requirements:
- CRUD + search + filters + SQLite persistence
- Loading, error, and empty states implemented
- Clean architecture (models, providers, screens separated)
- README with screenshots and features list
- Tested on at least one device/emulator

Submit GitHub repo link + APK or Play-store-style screenshots. This is a graded Phase 2 project.`,
    gradingCriteria: 'All features work, states handled, code organized, documentation present.',
    resources: [FLUTTER_DOCS, COOKBOOK]
  },

  // ============ PHASE 3: Backend Integration ============
  {
    phase: 3, day: 13,
    title: 'HTTP Requests, REST APIs, and JSON',
    summary: 'Consume REST APIs: http/dio, JSON serialization, models from JSON.',
    instructions: `Day 13 objectives:
- Make GET requests with http or dio
- Parse JSON into Dart models (fromJson/toJson)
- Handle async loading in UI
- Understand REST basics (resources, methods, status codes)

Steps:
1. Add http package; create an ApiService class.
2. Fetch https://jsonplaceholder.typicode.com/posts (public test API).
3. Create a Post model with fromJson factory.
4. Display posts in a ListView with FutureBuilder or Riverpod FutureProvider.
5. Handle errors and show a retry option.`,
    notes: `Key concepts:
- REST: resources via URLs, GET/POST/PUT/DELETE, JSON bodies.
- http.get(Uri.parse(url)) -> Response with .statusCode, .body.
- jsonDecode(body) -> Map; model.fromJson(map).
- FutureProvider<T> in Riverpod for async data.
- Status codes: 200 OK, 201 Created, 400/404/500 errors.

Common mistakes:
- Not checking statusCode before parsing.
- Parsing JSON on the UI thread for large payloads.
- Forgetting content-type headers on POST.`,
    questions: [
      q('Which HTTP method retrieves a resource?',
        ['POST', 'GET', 'PUT', 'DELETE'], 1,
        'GET is safe and idempotent for retrieval.'),
      q('What does a 201 status code mean?',
        ['OK', 'Created', 'Bad request', 'Server error'], 1,
        '201 = resource successfully created.'),
      q('How do you convert a JSON map to a Dart object?',
        ['jsonEncode', 'Model.fromJson(map)', 'toString()', 'cast()'], 1,
        'A fromJson factory constructor parses the map.'),
      q('Which Riverpod provider type fetches async data once?',
        ['StateProvider', 'FutureProvider', 'StreamProvider only', 'Provider of int'], 1,
        'FutureProvider manages a Future and exposes AsyncValue.')
    ],
    assignment: `Build "posts_browser":
1. Fetch posts from JSONPlaceholder (or your own test endpoint).
2. Post model with id, title, body, userId.
3. ListView of posts; tap to open detail screen.
4. Pull-to-refresh reloads data.
5. Error state with retry.

Submit GitHub link + screenshots.`,
    gradingCriteria: 'API calls work, models parse correctly, UI states handled.',
    resources: [FLUTTER_DOCS, COOKBOOK]
  },
  {
    phase: 3, day: 14,
    title: 'GET, POST, PUT, and DELETE Operations',
    summary: 'Full CRUD against a REST API with proper request bodies and responses.',
    instructions: `Day 14 objectives:
- Perform all four HTTP verbs correctly
- Send JSON bodies with correct headers
- Update and delete resources via API
- Reflect server responses in UI state

Steps:
1. Extend posts_browser: add "create post" form (title, body).
2. POST to /posts; prepend returned post (with new id) to list.
3. Add edit: PUT /posts/:id with updated fields.
4. Add delete: DELETE /posts/:id with confirmation dialog.
5. Show SnackBars for success/failure of each operation.`,
    notes: `Key concepts:
- POST body: jsonEncode({'title': t, 'body': b, 'userId': 1})
- headers: {'Content-Type': 'application/json'}
- PUT replaces resource; PATCH partially updates.
- DELETE returns 200/204 usually with empty body.
- Optimistic UI vs waiting for server — pick one and be consistent.

Common mistakes:
- Forgetting Content-Type header -> 415 errors.
- Not handling 404 on delete of missing id.
- Updating UI before server confirms (optimistic bugs).`,
    questions: [
      q('Which verb creates a new resource?',
        ['PUT', 'POST', 'PATCH', 'GET'], 1,
        'POST creates; PUT typically replaces at a known URI.'),
      q('What header is required when sending a JSON body?',
        ['Authorization only', 'Content-Type: application/json', 'Accept: text/html', 'None'], 1,
        'Content-Type tells the server how to parse the body.'),
      q('What does DELETE /posts/5 do?',
        ['Updates post 5', 'Removes post 5', 'Lists posts', 'Creates post 5'], 1,
        'DELETE targets the resource at the URI.'),
      q('PUT vs PATCH?',
        ['Same', 'PUT replaces whole resource; PATCH partial update', 'PATCH is faster', 'PUT is deprecated'], 1,
        'PATCH sends only changed fields.')
    ],
    assignment: `Complete CRUD in posts_browser:
- Create, read (list+detail), update, delete posts
- Confirmation before delete
- Loading states on each action
- Form validation on create/edit

Submit GitHub link + short demo recording.`,
    gradingCriteria: 'All four verbs work end-to-end, errors handled, UI stays consistent.',
    resources: [FLUTTER_DOCS, COOKBOOK]
  },
  {
    phase: 3, day: 15,
    title: 'Authentication, JWT, Token Storage, Login, and Logout',
    summary: 'User auth in Flutter: login flow, JWT storage, attaching tokens, logout.',
    instructions: `Day 15 objectives:
- Implement login/logout flow against a JWT API
- Store tokens securely (flutter_secure_storage)
- Attach Authorization headers automatically (dio interceptor)
- Protect routes based on auth state

Steps:
1. Use a test API (e.g. https://dummyjson.com/auth or your Phase 3 backend later).
2. Login screen: email+password -> POST /auth/login -> receive token.
3. Store accessToken in flutter_secure_storage.
4. Create an AuthProvider (Riverpod) exposing isLoggedIn/user.
5. Dio interceptor adds "Authorization: Bearer <token>" to requests.
6. Logout clears storage and resets provider; redirect to login.`,
    notes: `Key concepts:
- JWT: header.payload.signature; send as Bearer token.
- flutter_secure_storage for tokens (Keychain/Keystore), NOT SharedPreferences.
- Dio Interceptor: onRequest add header; onError handle 401 -> logout.
- Auth state as Riverpod StateNotifier or AsyncNotifier.
- Route guards: redirect to /login when unauthenticated.

Common mistakes:
- Storing tokens in plain SharedPreferences (insecure).
- Not handling token expiry (401 -> refresh or re-login).
- Checking auth only on login screen, not globally.`,
    questions: [
      q('Where should JWT tokens be stored on mobile?',
        ['SharedPreferences', 'flutter_secure_storage', 'Plain files', 'Memory only'], 1,
        'Secure storage uses OS keystore/keychain.'),
      q('How is a JWT sent to the API?',
        ['Query param', 'Authorization: Bearer <token>', 'Cookie only', 'Body field'], 1,
        'Bearer token in the Authorization header is standard.'),
      q('What should happen on a 401 response?',
        ['Ignore it', 'Clear session and redirect to login (or refresh)', 'Retry forever', 'Crash'], 1,
        '401 means unauthenticated — session must be refreshed or ended.'),
      q('Which Dio feature auto-adds headers to every request?',
        ['BaseOptions only', 'Interceptor', 'Transformer', 'Adapter'], 1,
        'Interceptors mutate requests/responses centrally.')
    ],
    assignment: `Add auth to your app:
1. Login + register screens with validation.
2. Secure token storage; auto-attach to API calls.
3. Protected routes: unauthenticated users redirected to login.
4. Profile screen shows logged-in user; logout button works.
5. Handle expired token gracefully.

Submit GitHub link + screenshots of login flow.`,
    gradingCriteria: 'Tokens stored securely, interceptor works, route protection enforced.',
    resources: [FLUTTER_DOCS, COOKBOOK]
  },
  {
    phase: 3, day: 16,
    title: 'Node.js, Express, and Flutter Backend Integration',
    summary: 'Build a small Express API and connect your Flutter app to it end-to-end.',
    instructions: `Day 16 objectives:
- Scaffold an Express server (Node.js)
- Define REST endpoints (GET/POST) with JSON responses
- Connect Flutter app to YOUR backend instead of public APIs
- Understand CORS and environment config

Steps:
1. mkdir backend && npm init -y && npm i express cors dotenv
2. Create server.js: express app, cors, JSON middleware, routes /api/items GET+POST.
3. In-memory array or SQLite for storage (simple).
4. Run on localhost:5000; test with Postman/curl.
5. In Flutter, point ApiService baseUrl to http://localhost:5000/api (use 10.0.2.2 for Android emulator).
6. Fetch and display items from YOUR API.`,
    notes: `Key concepts:
- Express: app.get/post/put/delete, res.json(), req.body.
- CORS: app.use(cors()) for cross-origin Flutter web/app calls.
- Android emulator reaches host via 10.0.2.2, iOS via localhost.
- .env for PORT and secrets; never hardcode.
- For production use HTTPS and a real DB.

Common mistakes:
- Using localhost on a physical device (won't work — use LAN IP).
- Forgetting CORS -> browser/emulator blocked.
- Exposing secrets in client code.`,
    questions: [
      q('What does CORS do?',
        ['Compresses responses', 'Controls which origins may call your API', 'Encrypts traffic', 'Caches requests'], 1,
        'CORS headers let browsers/apps call cross-origin APIs.'),
      q('How does an Android emulator reach your PC localhost server?',
        ['localhost', '10.0.2.2', '127.0.0.1', 'It cannot'], 1,
        '10.0.2.2 is the emulator alias for host machine.'),
      q('Where should API base URLs/secrets live?',
        ['Hardcoded in widgets', '.env / config files (not secrets in app)', 'localStorage', 'README'], 1,
        'Config via env; real secrets stay server-side.'),
      q('Which middleware parses JSON bodies in Express?',
        ['cors()', 'express.json()', 'helmet only', 'bodyParser urlencoded only'], 1,
        'express.json() populates req.body for JSON payloads.')
    ],
    assignment: `Deploy a minimal backend + Flutter client:
Backend (Express):
- GET /api/tasks, POST /api/tasks, PUT /api/tasks/:id, DELETE /api/tasks/:id
- In-memory or SQLite storage
Flutter:
- Task list screen consuming YOUR API
- Add/delete tasks from UI
- Works on emulator or physical device (document the URL used)

Submit GitHub repo (both folders) + demo.`,
    gradingCriteria: 'API endpoints correct, Flutter integrates, CORS handled, code clean.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 3, day: 17,
    title: 'MongoDB, Database Operations, and Firebase Fundamentals',
    summary: 'Persist backend data in MongoDB; overview of Firebase services for Flutter.',
    instructions: `Day 17 objectives:
- Connect Express to MongoDB (Mongoose or native driver)
- CRUD documents and relate them to your API
- Understand Firebase basics: Auth, Firestore, Storage
- Choose SQL vs NoSQL vs BaaS appropriately

Steps:
1. Create a MongoDB Atlas free cluster (or local mongod).
2. In Express, add mongoose; define a Task schema (title, done, createdAt).
3. Replace in-memory storage with Mongo queries.
4. Test all CRUD endpoints again from Flutter.
5. (Optional) Create a Firebase project; note where Auth/Firestore would fit your app.`,
    notes: `Key concepts:
- MongoDB: collections of JSON documents; flexible schema.
- Mongoose: schemas, models, async CRUD (find, findById, save, deleteOne).
- Atlas: cloud MongoDB; connection string in .env (never commit!).
- Firebase: managed BaaS — Auth, Firestore (NoSQL DB), Storage, Functions.
- Firestore Flutter: FirebaseFirestore.instance.collection('tasks').add(...)

Common mistakes:
- Committing Atlas connection strings with passwords.
- No schema validation -> inconsistent documents.
- Mixing Mongo _id (string) with numeric ids in Flutter models.`,
    questions: [
      q('What is MongoDB?',
        ['A relational SQL database', 'A document-oriented NoSQL database', 'A key-value cache only', 'A graph database'], 1,
        'MongoDB stores JSON-like documents in collections.'),
      q('What does Mongoose provide?',
        ['HTTP client', 'Schema modeling and validation for MongoDB', 'UI widgets', 'Authentication'], 1,
        'Mongoose adds schemas, validators, and helpers over the driver.'),
      q('Which Firebase service handles user login?',
        ['Firestore', 'Firebase Auth', 'Storage', 'Functions'], 1,
        'Firebase Auth manages authentication.'),
      q('Firestore is best described as:',
        ['SQL tables', 'NoSQL document database synced in realtime', 'File storage', 'A CDN'], 1,
        'Firestore is a realtime document store.')
    ],
    assignment: `Persist your backend in MongoDB:
- Tasks stored in MongoDB Atlas (or local)
- All CRUD endpoints use the DB
- Flutter app unchanged (still works)
- .env.example documents required vars (no real secrets committed)

Submit GitHub link + Postman/curl evidence of persistence.`,
    gradingCriteria: 'Data persists in Mongo, endpoints work, secrets handled safely.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 3, day: 18,
    title: 'API Error Handling, Pagination, and Response Management — Project: Full-Stack E-Commerce Mobile App',
    summary: 'Production API patterns: error formats, pagination, caching. Phase 3 project: Full-Stack E-Commerce Mobile App.',
    instructions: `Day 18 objectives:
- Standardize API error responses {message, code}
- Implement pagination (page/limit, total, hasMore)
- Consistent response envelope {data, meta, error}
- Frontend: centralized error handling + paginated lists

Project: Full-Stack E-Commerce Mobile App
Backend (Express + Mongo):
- Products collection seeded with 30+ items (name, price, image, category)
- GET /api/products?page=&limit= & category filter
- GET /api/products/:id, auth-protected POST /api/orders
Frontend (Flutter + Riverpod):
- Product grid with pagination (infinite scroll or "Load more")
- Product detail screen
- Cart (Riverpod state) + checkout creating an order via API
- Login required to checkout (reuse Day 15 auth)

Bonus: image loading with cached_network_image.`,
    notes: `Key concepts:
- Error envelope: res.status(400).json({error:{code:'VALIDATION',message:'...'}})
- Pagination: ?page=2&limit=10 -> {data:[], meta:{page,total,pages}}
- Frontend: one ApiException class; interceptors map errors to it.
- Infinite scroll: scrollController + loadMore when near bottom.
- Never expose stack traces to clients in production.

Common mistakes:
- Different error shapes per endpoint.
- Off-by-one in page counts.
- Refetching page 1 on every scroll event.`,
    questions: [
      q('What is a good API error response shape?',
        ['Plain text "error"', '{ error: { code, message } }', 'HTTP 200 with error flag', 'Stack trace'], 1,
        'Structured errors let clients react programmatically.'),
      q('What does pagination prevent?',
        ['CORS errors', 'Huge payloads / slow responses', 'Auth issues', 'JSON parsing'], 1,
        'Pagination returns data in chunks.'),
      q('Which widget shows network images with caching?',
        ['Image.file', 'cached_network_image package', 'Image.memory only', 'FadeInImage.network only'], 1,
        'cached_network_image adds disk cache + placeholders.'),
      q('What should an order POST return on success?',
        ['Nothing', '201 + created order object', '200 + HTML', '500 always'], 1,
        '201 Created with the resource is RESTful.')
    ],
    assignment: `Submit the Full-Stack E-Commerce Mobile App:
- Working backend (Express + MongoDB) with pagination + auth
- Flutter app: browse, detail, cart, checkout
- README documenting endpoints and how to run both
- Demo screenshots/screen recording

This is a graded Phase 3 capstone project.`,
    gradingCriteria: 'End-to-end flow works, pagination implemented, auth enforced, code quality.',
    resources: [FLUTTER_DOCS, COOKBOOK]
  },

  // ============ PHASE 4: Advanced Flutter and Professional Development ============
  {
    phase: 4, day: 19,
    title: 'Clean Architecture and Separation of Concerns',
    summary: 'Structure apps in layers: presentation, domain, data. Dependency rule.',
    instructions: `Day 19 objectives:
- Understand Clean Architecture layers (presentation/domain/data)
- Depend on abstractions (repositories), not concretions
- Organize imports so inner layers never import outer ones
- Refactor a feature of your app into the layered structure

Steps:
1. Choose one feature (e.g., products or tasks).
2. Create folders: features/<name>/{presentation,domain,data}.
3. Move UI to presentation/, business logic to domain/ (usecases), API/DB to data/.
4. Define repository interface in domain; implement in data.
5. Presentation depends only on domain interfaces.`,
    notes: `Key concepts:
- Presentation: widgets, providers/controllers.
- Domain: entities, repository interfaces, use cases (pure Dart).
- Data: models (DTOs), datasources (API/local), repository implementations.
- Dependency rule: dependencies point inward only.
- Entities vs models: entities are pure; models may include JSON logic.

Common mistakes:
- Widgets calling API directly (skip domain).
- Domain importing Flutter or dio.
- Anemic layers that just pass data through with no logic.`,
    questions: [
      q('Which layer contains widgets and UI logic?',
        ['Domain', 'Presentation', 'Data', 'Infrastructure only'], 1,
        'Presentation handles UI.'),
      q('Where do repository interfaces live in Clean Architecture?',
        ['Data layer', 'Domain layer', 'Presentation', 'main.dart'], 1,
        'Interfaces belong to the inner domain layer.'),
      q('What is the dependency rule?',
        ['Outer imports inner only', 'Inner imports outer only', 'All layers import each other', 'No imports allowed'], 0,
        'Inner layers must not depend on outer layers.'),
      q('What lives in the data layer?',
        ['Widgets', 'API clients, DTOs, repository implementations', 'Business rules only', 'Routing'], 1,
        'Data handles external sources and mapping.')
    ],
    assignment: `Refactor one feature of your e-commerce app:
- Apply features/products/{presentation,domain,data}
- Product entity + ProductModel (fromJson)
- ProductsRepository interface + ApiProductsRepository
- Provider/usecase wiring in presentation
- README diagram of your layers

Submit GitHub link showing before/after structure.`,
    gradingCriteria: 'Layers respect dependency rule, repository abstraction used, code compiles.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 4, day: 20,
    title: 'Feature-Based Structure, Repositories, and Service Layers',
    summary: 'Organize by feature, repository pattern, and service abstractions for APIs and storage.',
    instructions: `Day 20 objectives:
- Organize lib/ by feature, not by type
- Standard repository pattern (getAll/getById/create/update/delete)
- Service classes for cross-cutting concerns (ApiClient, CacheService)
- Shared kernel for truly common code

Steps:
1. Restructure lib/: core/, features/auth/, features/products/, features/cart/.
2. Create core/network/api_client.dart wrapping dio (base options, interceptors).
3. Create core/storage/local_storage.dart wrapping SharedPreferences/SQLite.
4. Each feature gets data/domain/presentation subfolders.
5. Ensure no feature imports another feature's internals — share via core/ only.`,
    notes: `Key concepts:
- Feature-first beats type-first for medium/large apps.
- ApiClient: single place for baseUrl, auth headers, error mapping.
- Repository = facade over datasources; consumers don't know the source.
- core/ holds only genuinely shared code (network, storage, utils, theme).
- Barrel files (index.dart) can simplify imports but don't hide deps.

Common mistakes:
- Putting everything in core/ "because it might be reused".
- Features importing each other's data layer.
- God-objects doing API + DB + UI together.`,
    questions: [
      q('Feature-first structure means:',
        ['Folders by type (models/, views/)', 'Folders per feature with internal layers', 'One file per screen only', 'No folders'], 1,
        'Each feature owns its layers inside its folder.'),
      q('What is a repository?',
        ['A UI widget', 'Abstraction over data sources', 'A database', 'A route'], 1,
        'Repositories hide whether data comes from API, cache, or DB.'),
      q('Where should an HTTP client wrapper live?',
        ['In a widget', 'core/network or data layer', 'Domain entities', 'pubspec only'], 1,
        'Shared infrastructure belongs in core or data.'),
      q('Why avoid features importing each other?',
        ['Slower builds', 'Tight coupling and merge conflicts', 'Required by Flutter', 'It crashes'], 1,
        'Loose coupling keeps features independent and testable.')
    ],
    assignment: `Restructure your app to feature-first:
- lib/core/{network,storage,theme,utils}
- lib/features/{auth,products,cart}/{data,domain,presentation}
- ApiClient with interceptors in core
- Document your structure in README

Submit GitHub link + tree output.`,
    gradingCriteria: 'Clear feature boundaries, no cross-feature internals, app still works.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 4, day: 21,
    title: 'Advanced Riverpod and Dependency Injection',
    summary: 'AsyncNotifier, FutureProvider.family, dependency overrides, and testable providers.',
    instructions: `Day 21 objectives:
- Use AsyncNotifier/StreamNotifier for complex async state
- Provider.family for parameterized providers
- Override providers for tests and environments
- Compose providers (one provider watches another)

Steps:
1. Convert a simple FutureProvider to AsyncNotifier with build() + methods.
2. Create productDetailProvider = FutureProvider.family<int, Product>.
3. Compose: cartTotalProvider watches cartProvider and computes total.
4. Use ProviderScope(overrides:) to inject a mock ApiClient in a widget test.
5. Document your provider graph in README.`,
    notes: `Key concepts:
- AsyncNotifier<T>: build() returns Future<T>; methods mutate state.
- state = AsyncValue.data/error/loading — handle all three in UI.
- .family creates provider instances per parameter.
- overrides replace providers at the root (testing, flavors).
- ref.watch inside providers creates reactive composition.

Common mistakes:
- Calling async methods without updating state.
- Forgetting AsyncValue error/loading branches in UI.
- Overriding at wrong level (per-widget vs root).`,
    questions: [
      q('What does AsyncNotifier manage?',
        ['Only sync state', 'Async state with loading/error/data', 'Routes', 'Themes'], 1,
        'AsyncNotifier exposes AsyncValue states.'),
      q('What is Provider.family used for?',
        ['Family events', 'Parameterized provider instances', 'Widget families', 'Pubspec deps'], 1,
        'family generates providers per argument (e.g. product id).'),
      q('How do you inject a mock for testing?',
        ['Edit source code', 'ProviderScope(overrides: [...])', 'Environment variables only', 'Comments'], 1,
        'overrides swap provider implementations at runtime.'),
      q('What happens when one provider watches another?',
        ['Nothing', 'It rebuilds when the dependency changes', 'Infinite loop always', 'Compile error'], 1,
        'Provider composition creates reactive dependencies.')
    ],
    assignment: `Upgrade state management in your app:
- At least one AsyncNotifier (e.g., products or orders)
- One .family provider (product detail by id)
- One composed provider (cart total from cart items)
- One widget test using overrides with a fake repository

Submit GitHub link + test output.`,
    gradingCriteria: 'Async states handled fully, family used correctly, override-based test passes.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 4, day: 22,
    title: 'Unit Testing and Widget Testing',
    summary: 'flutter_test: unit tests for logic, widget tests for UI, mocking dependencies.',
    instructions: `Day 22 objectives:
- Write unit tests for providers, use cases, and models
- Write widget tests pumping widgets and tapping buttons
- Mock repositories/datasources with mocktail or fakes
- Aim for meaningful coverage of critical flows

Steps:
1. Test a pure function/usecase first (e.g., cart total calculation).
2. Test model fromJson/toJson round-trips.
3. Widget test: pump your login or product card; verify text renders.
4. Test a button tap calls the expected callback (fake repository).
5. Run flutter test and fix failures; aim for green suite.`,
    notes: `Key concepts:
- test()/expect() from flutter_test; group() organizes suites.
- WidgetTester: pumpWidget, tap, enterText, pumpAndSettle.
- Fakes > mocks for simple cases; mocktail for verifying calls.
- Override providers in tests to inject fakes.
- Test behavior, not implementation details.

Common mistakes:
- Testing framework internals.
- Missing pumpAndSettle -> flaky async tests.
- Not disposing controllers in tests -> warnings.`,
    questions: [
      q('Which function runs a single unit test?',
        ['describe()', 'test()', 'it() only', 'check()'], 1,
        'test(description, body) defines a test case.'),
      q('What does pumpAndSettle do in widget tests?',
        ['Builds once', 'Waits until no frames are scheduled', 'Restarts app', 'Takes screenshot'], 1,
        'It pumps frames until animations/futures settle.'),
      q('How do you test a widget needing providers?',
        ['Ignore providers', 'Wrap in ProviderScope with overrides', 'Use real API', 'Skip testing'], 1,
        'overrides inject fakes/mocks.'),
      q('What should unit tests focus on?',
        ['Pixel-perfect UI', 'Logic correctness (inputs -> outputs)', 'Frame rates', 'Colors'], 1,
        'Unit tests verify business logic deterministically.')
    ],
    assignment: `Add tests to your app:
- Unit tests: cart total, product filtering, model parsing (min 5 tests)
- Widget tests: login form validation, product card renders, add-to-cart button (min 3 tests)
- All tests passing: flutter test output in README

Submit GitHub link + test report.`,
    gradingCriteria: 'Tests are meaningful and pass, coverage of critical logic.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 4, day: 23,
    title: 'Performance Optimization, Image Caching, and Responsive Design',
    summary: 'Profile and optimize: const constructors, image caching, list performance, responsive layouts.',
    instructions: `Day 23 objectives:
- Use DevTools performance overlay to find jank
- Apply const constructors and keys correctly
- Cache network images (cached_network_image)
- Optimize lists (builder, itemExtent, keys)
- Polish responsive layouts for phone/tablet/web

Steps:
1. Run app with --profile; open DevTools performance tab.
2. Find a scrolling list; convert to ListView.builder if not already.
3. Add const to static widgets; add keys to dynamic lists.
4. Replace Image.network with CachedNetworkImage (placeholder + errorWidget).
5. Test layouts at 360px, 768px, 1280px widths; fix overflows.`,
    notes: `Key concepts:
- const widgets skip rebuilds — use liberally for static UI.
- Keys preserve element state in dynamic lists.
- ListView.builder + itemExtent for fixed-height rows.
- cached_network_image: mem+disk cache, fadeIn, errorWidget.
- Overflow errors: use Expanded/Flexible/Wrap; check with DevTools.

Common mistakes:
- const on widgets with runtime values.
- image assets too large -> slow decode.
- setState rebuilding huge trees -> extract widgets.`,
    questions: [
      q('Why use const constructors?',
        ['Required syntax', 'Allows Flutter to skip rebuilding unchanged widgets', 'Faster compilation only', 'Reduces APK size always'], 1,
        'Const widgets are canonicalized and reused.'),
      q('What does cached_network_image add?',
        ['Animation only', 'Disk/memory caching plus placeholders', 'Security', 'Compression'], 1,
        'It caches images locally and shows placeholders.'),
      q('When is ListView.builder preferred?',
        ['Always', 'For long/dynamic lists', 'Only for grids', 'Never'], 1,
        'builder constructs items lazily as they become visible.'),
      q('What causes RenderFlex overflow?',
        ['Too many consts', 'Children exceeding available space', 'Missing keys', 'Async gaps'], 1,
        'Row/Column children need bounded space — use Expanded/Flexible.')
    ],
    assignment: `Performance pass on your app:
- Profile with DevTools; document one optimization you made
- All scrollable lists use builders
- Network images cached with placeholders
- No overflow errors at 360/768/1280 widths
- README "Performance" section listing changes

Submit GitHub link + before/after notes.`,
    gradingCriteria: 'Measurable improvements, no overflows, images cached.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 4, day: 24,
    title: 'Debugging, Permissions, Android Release, APK/App Bundle, GitHub, and Documentation — Project: Professional Release',
    summary: 'Debug like a pro, configure Android release, build APK/AAB, document on GitHub.',
    instructions: `Day 24 objectives:
- Debug with breakpoints, DevTools, and logging
- Configure Android permissions (INTERNET etc.)
- Build release APK and App Bundle
- Prepare professional GitHub README
- Tag a release version

Steps:
1. Debug pass: fix all warnings/errors; test error paths.
2. android/app/src/main/AndroidManifest.xml: add INTERNET permission for release.
3. flutter build apk --release and flutter build appbundle.
4. Update README: features, screenshots, setup instructions, API docs.
5. git tag v1.0.0; push code + release notes.`,
    notes: `Key concepts:
- Release builds strip debug code; test release mode too.
- INTERNET permission required in main manifest for release networking.
- App Bundle (.aab) for Play Store; APK for direct install.
- Signing: debug signing for testing; create upload keystore for Play.
- README: what, why, screenshots, setup, API, tech stack.

Common mistakes:
- Shipping debug-signed release to Play.
- Missing INTERNET permission -> network fails only in release.
- API keys committed to public repos.`,
    questions: [
      q('Which permission is required for network calls in release Android builds?',
        ['CAMERA', 'INTERNET', 'STORAGE', 'LOCATION'], 1,
        'INTERNET must be declared in the main manifest.'),
      q('APK vs App Bundle?',
        ['Same thing', 'APK installs directly; AAB is for Play Store delivery', 'AAB is bigger always', 'APK is web only'], 1,
        'Play prefers AAB for optimized delivery.'),
      q('What should a professional README include?',
        ['Only title', 'Features, screenshots, setup, API docs, tech stack', 'Passwords', 'Nothing'], 1,
        'README is your project\'s front door.'),
      q('Why test release builds?',
        ['Same as debug', 'Different optimizations/permissions can break things', 'Slower only', 'Required by law'], 1,
        'Release mode disables asserts and changes permissions behavior.')
    ],
    assignment: `Produce your professional release:
- Zero debug warnings; all features working
- Release APK + App Bundle built successfully
- Complete README (features, screenshots, setup, API docs)
- GitHub repo clean, tagged v1.0.0
- (Optional) Deploy backend to Render/Railway with env vars documented

Submit GitHub link + APK + screenshots. Phase 4 complete!`,
    gradingCriteria: 'Builds succeed, permissions correct, documentation professional.',
    resources: [FLUTTER_DOCS]
  },

  // ============ PHASE 5: Final Project and Portfolio ============
  {
    phase: 5, day: 25,
    title: 'Final Project Planning, Requirements, and Roadmap',
    summary: 'Define your final project: problem, users, features, architecture, and 6-day roadmap.',
    instructions: `Day 25 objectives:
- Choose a meaningful final project idea
- Write a one-page PRD: problem, users, features, screens
- Design the architecture (features, layers, backend choice)
- Break work into a day-by-day roadmap for Days 26-30

Steps:
1. Pick an idea (e.g., expense tracker, habit coach, campus events, recipe box — must use skills from Days 1-24).
2. Write PRD.md: overview, user stories, screens list, data model, API endpoints.
3. Draw simple navigation map and folder structure.
4. Create GitHub repo; commit PRD + roadmap.
5. Share plan for review (submit as assignment).`,
    notes: `Key concepts:
- Good final projects solve a real problem for a real user.
- Scope: achievable in 5 days — prefer depth over breadth.
- Data model first: entities, relationships, JSON shapes.
- API contract first: endpoints + request/response examples.
- Roadmap: Day 26 UI shell, 27 frontend features, 28 backend, 29 polish/test, 30 release.

Common mistakes:
- Over-scoping ("another Instagram").
- No data model -> rework later.
- Skipping the plan and coding blindly.`,
    questions: [
      q('What should a PRD contain?',
        ['Only colors', 'Problem, users, features, screens, data model', 'Source code', 'Ads'], 1,
        'A PRD captures what and why before how.'),
      q('Why define the API contract early?',
        ['Looks professional', 'Frontend and backend can develop in parallel', 'Required by Flutter', 'Reduces APK size'], 1,
        'Agreed contracts prevent integration surprises.'),
      q('What makes a good 5-day final project?',
        ['Huge scope', 'Focused scope using learned skills end-to-end', 'No backend', 'Copy of existing app'], 1,
        'End-to-end depth beats breadth.'),
      q('Where should your roadmap live?',
        ['In your head', 'Committed to the repo (e.g., ROADMAP.md)', 'In chat only', 'pubspec.yaml'], 1,
        'Versioned planning documents keep the team aligned.')
    ],
    assignment: `Submit your final project plan:
- PRD.md with problem, users, features, screens
- Data model + API endpoint list
- Folder structure and architecture notes
- Day-by-day roadmap for Days 26-30
- GitHub repo created with the docs committed

Submit GitHub link to the docs.`,
    gradingCriteria: 'Plan is realistic, uses course skills, covers all required sections.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 5, day: 26,
    title: 'UI/UX Design, Architecture, Navigation, and Project Structure',
    summary: 'Design your app\'s UI/UX, navigation flow, and technical structure before coding features.',
    instructions: `Day 26 objectives:
- Design screens with clear visual hierarchy
- Define navigation flow (routes, bottom nav, drawers)
- Set up theme (colors, typography) and design tokens
- Scaffold the feature-first project structure

Steps:
1. Sketch/wireframe your main screens (paper or Figma/free tool).
2. Define color palette + text theme in core/theme.
3. Set up go_router routes matching your screen list.
4. Create feature folders per your Day 20 structure.
5. Build the app shell: splash -> login/home with bottom nav placeholders.`,
    notes: `Key concepts:
- Visual hierarchy: one primary action per screen.
- Consistent spacing scale (4/8/16/24) and corner radii.
- Navigation: keep depth <= 3; bottom nav for top-level sections.
- Theme first: colors/fonts defined once, used everywhere.
- Empty/loading/error states designed upfront, not patched later.

Common mistakes:
- Designing screens in isolation (breaks navigation flow).
- Inconsistent spacing/colors across screens.
- Hardcoding styles instead of theme tokens.`,
    questions: [
      q('What is visual hierarchy?',
        ['Font size only', 'Arranging elements to guide attention to the most important content', 'Z-index', 'Color theory'], 1,
        'Hierarchy directs the user\'s eye through the screen.'),
      q('Why define a theme upfront?',
        ['Required by Material', 'Consistency across all screens', 'Faster build', 'SEO'], 1,
        'Theme tokens ensure a cohesive UI.'),
      q('Recommended max navigation depth?',
        ['10 screens', '~3 levels deep', 'Unlimited', '1 screen'], 1,
        'Shallow navigation prevents users getting lost.'),
      q('What belongs in core/theme?',
        ['Business logic', 'Colors, text styles, spacing constants', 'API calls', 'Database'], 1,
        'Theme holds design tokens only.')
    ],
    assignment: `Build your app shell:
- Theme defined (colors, typography)
- All routes registered in go_router
- Bottom nav / drawer shell with placeholder screens
- Splash screen -> auth gate -> main shell
- Screenshot of each placeholder screen

Submit GitHub link + screenshots.`,
    gradingCriteria: 'Navigation complete, theme consistent, structure matches plan.',
    resources: [FLUTTER_DOCS, WIDGETS_DOCS]
  },
  {
    phase: 5, day: 27,
    title: 'Core Frontend Features, Reusable Widgets, and State Management',
    summary: 'Implement your app\'s main screens and features with clean state management.',
    instructions: `Day 27 objectives:
- Build all core screens from your PRD
- Create reusable widgets (cards, buttons, inputs, empty states)
- Wire features to providers (Riverpod) end-to-end
- Implement forms with validation where needed

Steps:
1. Build shared widgets: AppButton, AppTextField, EmptyState, LoadingView.
2. Implement feature UIs screen by screen per roadmap.
3. Connect each feature to its provider/repository.
4. Add form validation on all user inputs.
5. Test every flow manually; fix obvious bugs.`,
    notes: `Key concepts:
- Reusable widgets = consistent UI + less code.
- Keep widgets dumb: they emit events, parents decide.
- Providers own state; widgets watch and render.
- Validate early, validate specifically ("Email is invalid" not "Error").
- Design your empty/loading/error states now, not later.

Common mistakes:
- Copy-pasting widget code instead of extracting.
- Business logic inside build() methods.
- Skipping validation "for now" (you won't come back).`,
    questions: [
      q('What makes a widget "reusable"?',
        ['It is long', 'Parameterized and used in multiple places', 'It has setState', 'It is in main.dart'], 1,
        'Reusability comes from parameters + single responsibility.'),
      q('Where should business logic live?',
        ['In build()', 'In providers/usecases/domain', 'In widgets only', 'In pubspec'], 1,
        'Logic belongs outside the widget tree.'),
      q('Why validate forms specifically?',
        ['Looks nicer', 'Users fix problems faster with clear messages', 'Required by law', 'Faster rendering'], 1,
        'Specific errors reduce user frustration.'),
      q('What is a "dumb" widget?',
        ['Slow widget', 'UI-only widget that emits callbacks', 'Widget without build()', 'Stateless only'], 1,
        'Dumb widgets render props and emit events.')
    ],
    assignment: `Implement core frontend:
- All main screens functional (per PRD)
- At least 3 reusable custom widgets
- State managed via Riverpod providers
- Forms validated
- Manual test checklist completed (in README)

Submit GitHub link + screen recording of main flows.`,
    gradingCriteria: 'Screens match PRD, widgets reused, state flows work end-to-end.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 5, day: 28,
    title: 'Backend, Database, APIs, Authentication, and CRUD Integration',
    summary: 'Wire your final project\'s backend: database, REST API, auth, and full CRUD.',
    instructions: `Day 28 objectives:
- Finalize data model in your database (MongoDB/Postgres/Firebase)
- Implement all API endpoints your app needs
- Integrate JWT auth end-to-end (register/login/protected routes)
- Connect every frontend feature to real API data

Steps:
1. Finalize schemas/models for all entities.
2. Implement endpoints: list, detail, create, update, delete + auth.
3. Add auth middleware protecting write endpoints.
4. Update Flutter repositories to call real endpoints.
5. Seed demo data; test every screen against live API.`,
    notes: `Key concepts:
- Keep API contracts stable; version if needed (/api/v1).
- Validate all inputs server-side (never trust client).
- Hash passwords (bcrypt); sign JWTs with secret + expiry.
- Return consistent envelopes: {data} / {error:{code,message}}.
- Seed script for demo data makes demos reliable.

Common mistakes:
- Client-side only "auth" (fake protection).
- N+1 queries / missing indexes on large data.
- Exposing stack traces or secrets in responses.`,
    questions: [
      q('Where must input validation happen?',
        ['Client only', 'Server side always (client validation is UX only)', 'Never', 'Database only'], 1,
        'Server validation is the security boundary.'),
      q('How should passwords be stored?',
        ['Plain text', 'Hashed (bcrypt/argon2)', 'Base64', 'Encrypted reversible'], 1,
        'One-way hashing with salt is standard.'),
      q('What protects write endpoints?',
        ['CORS only', 'Auth middleware checking JWT', 'Hidden URLs', 'Long loading times'], 1,
        'JWT middleware verifies the caller.'),
      q('Why seed demo data?',
        ['Required', 'Reliable demos and testing without manual entry', 'SEO', 'Speed only'], 1,
        'Seeds make environments reproducible.')
    ],
    assignment: `Integrate backend fully:
- All entities persisted in database
- Full CRUD API working (test with Postman)
- Auth: register/login, protected endpoints
- Flutter app reads/writes real data everywhere
- Seed script included

Submit GitHub link + API test evidence + app demo.`,
    gradingCriteria: 'End-to-end CRUD works, auth enforced server-side, data persists.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 5, day: 29,
    title: 'Testing, Bug Fixing, Optimization, and Android Device Testing',
    summary: 'QA your final project: tests, bug bash, performance, and real-device testing.',
    instructions: `Day 29 objectives:
- Run and extend your unit + widget tests
- Bug-bash every flow; log and fix issues
- Performance check on a real device
- Test on physical Android device(s) if available
- Freeze features; only fixes from here

Steps:
1. flutter test — all green; add tests for new features.
2. Checklist test: every screen, every form, every API failure path.
3. Test airplane-mode/offline behavior — graceful errors.
4. Profile on device: scroll smoothness, image loading, memory.
5. Fix all critical bugs; document known issues in README.`,
    notes: `Key concepts:
- Test the unhappy paths: no network, bad input, empty states.
- Physical device testing catches real-world issues (permissions, performance).
- Monitor memory leaks: controllers, streams, timers disposed.
- Accessibility quick pass: contrast, tap targets, semantics.
- Bug log: severity, steps to reproduce, status.

Common mistakes:
- Testing only the happy path.
- Ignoring release-mode-only bugs.
- Shipping with known crashes "to fix later".`,
    questions: [
      q('What should you test beyond the happy path?',
        ['Nothing', 'Error states, offline, bad input, empty data', 'Only UI colors', 'Only load time'], 1,
        'Edge cases break real apps.'),
      q('Why test on a physical device?',
        ['Required', 'Catches real performance/permission issues emulators miss', 'Looks professional', 'Faster'], 1,
        'Real hardware reveals real problems.'),
      q('What indicates a memory leak in Flutter?',
        ['Low FPS only', 'Growing memory in DevTools over time', 'White screen', 'Slow API'], 1,
        'Watch memory graph for unbounded growth.'),
      q('What does "feature freeze" mean?',
        ['Stop coding', 'Only bug fixes and polish, no new features', 'Delete code', 'Rename project'], 1,
        'Freeze prevents last-minute instability.')
    ],
    assignment: `QA report + fixes:
- All tests passing (unit + widget)
- Bug bash checklist completed; critical bugs fixed
- Performance verified on device/emulator
- Known issues documented in README
- Release candidate build produced

Submit GitHub link + QA notes + release build.`,
    gradingCriteria: 'Tests pass, critical bugs fixed, performance acceptable.',
    resources: [FLUTTER_DOCS]
  },
  {
    phase: 5, day: 30,
    title: 'Final Review, APK/App Bundle, GitHub, Documentation, Screenshots, and Portfolio Presentation',
    summary: 'Ship it: final polish, release builds, complete documentation, and present your portfolio project.',
    instructions: `Day 30 objectives:
- Final code review and cleanup
- Build release APK + App Bundle
- Complete professional README + documentation
- Capture screenshots/screen recording
- Prepare portfolio presentation (what you built, challenges, learnings)

Steps:
1. Final review: remove dead code, TODOs, debug prints, unused deps.
2. flutter build apk --release && flutter build appbundle.
3. README: description, features, screenshots, architecture diagram, setup guide, API docs, tech stack.
4. Capture 3-5 screenshots + 30-60s demo recording.
5. Write PORTFOLIO.md: project story, your role, challenges overcome, what you learned.
6. Tag release v1.0.0 and present your work.`,
    notes: `Key concepts:
- Your portfolio project IS the proof of the 30 days.
- README quality often matters more than code for recruiters.
- Document decisions: why this architecture, what you'd do differently.
- Screenshots should show real data, clean states, key features.
- Highlight challenges solved — that's what interviewers ask about.

Common mistakes:
- Last-minute untested changes.
- README with placeholder text.
- No evidence of testing/documentation effort.`,
    questions: [
      q('What makes a strong portfolio README?',
        ['Long code dumps', 'Clear description, screenshots, setup, architecture, learnings', 'Only badges', 'Nothing'], 1,
        'Recruiters scan READMEs first — make it count.'),
      q('What should PORTFOLIO.md include?',
        ['Passwords', 'Project story, challenges, learnings, your contributions', 'Ads', 'Nothing'], 1,
        'It tells the narrative behind the code.'),
      q('Why tag a release?',
        ['Required', 'Marks a stable, reproducible version', 'Slows git', 'SEO'], 1,
        'Tags mark meaningful milestones.'),
      q('What do interviewers most want to hear about?',
        ['Syntax memorization', 'Challenges you faced and how you solved them', 'Framework names', 'Copy-paste skills'], 1,
        'Problem-solving stories demonstrate real skill.')
    ],
    assignment: `Final submission — the complete package:
- Production-ready app (APK + App Bundle built)
- Backend deployed or runnable with docs
- Professional README + PORTFOLIO.md
- Screenshots + demo recording
- GitHub repo tagged v1.0.0, clean history
- 5-minute presentation of your project

Congratulations — you completed the 30-Day Flutter Challenge!`,
    gradingCriteria: 'Complete, documented, professional project demonstrating all 30 days of learning.',
    resources: [FLUTTER_DOCS]
  }
];

module.exports = { phases, days };
