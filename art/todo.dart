import 'dart:io';

void main() {
  List<String> tasks = [];

  while (true) {
    print("\n====== TODO LIST MENU ======");
    print("1. Add Task");
    print("2. View Tasks");
    print("3. Remove Task");
    print("4. Exit");
    print("Enter your choice:");

    int choice = int.parse(stdin.readLineSync()!);

    switch (choice) {
      case 1:
        print("Enter task name:");
        String? task = stdin.readLineSync();
        tasks.add(task!);
        print("Task added successfully!");
        break;

      case 2:
        if (tasks.isEmpty) {
          print("No tasks available.");
        } else {
          print("\nYour Tasks:");
          for (int i = 0; i < tasks.length; i++) {
            print("${i + 1}. ${tasks[i]}");
          }
        }
        break;

      case 3:
        if (tasks.isEmpty) {
          print("No tasks to remove.");
        } else {
          print("Enter task number to remove:");
          int index = int.parse(stdin.readLineSync()!);
          if (index > 0 && index <= tasks.length) {
            tasks.removeAt(index - 1);
            print("Task removed successfully!");
          } else {
            print("Invalid task number.");
          }
        }
        break;

      case 4:
        print("Exiting program...");
        return;

      default:
        print("Invalid choice. Try again.");
    }
  }
}