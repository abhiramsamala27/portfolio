import java.util.Scanner;

public class GrammarCheck {
    public static void main(String[] args) {
        String input = "";
        if (args.length > 0) {
            input = args[0];
        } else {
            Scanner scanner = new Scanner(System.in);
            if (scanner.hasNextLine()) {
                input = scanner.nextLine().trim();
            }
            scanner.close();
        }

        if (input.isEmpty()) {
            System.out.println(" is neither in X nor Y");
            return;
        }

        boolean inX = isX(input);
        boolean inY = isY(input);

        if (inX) {
            System.out.println(input + " is in X");
        } else if (inY) {
            System.out.println(input + " is in Y");
        } else {
            System.out.println(input + " is neither in X nor Y");
        }
    }

    /**
     * Determines whether a string belongs to language X.
     * X -> xY | yY | x
     */
    public static boolean isX(String str) {
        if (str == null || str.isEmpty()) {
            return false;
        }
        char first = str.charAt(0);
        if (first == 'x') {
            return str.length() == 1 || isY(str.substring(1));
        } else if (first == 'y') {
            return str.length() > 1 && isY(str.substring(1));
        }
        return false;
    }

    /**
     * Determines whether a string belongs to language Y.
     * Y -> yX | xX | y
     */
    public static boolean isY(String str) {
        if (str == null || str.isEmpty()) {
            return false;
        }
        char first = str.charAt(0);
        if (first == 'y') {
            return str.length() == 1 || isX(str.substring(1));
        } else if (first == 'x') {
            return str.length() > 1 && isX(str.substring(1));
        }
        return false;
    }
}
