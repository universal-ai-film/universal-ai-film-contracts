import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;

class VerifyContracts {
    public static void main(String[] args) throws Exception {
        for (String name : new String[]{"project-bible", "handoff", "project-snapshot", "skill-package"}) {
            String resource = "contracts/" + name + ".schema.json";
            try (InputStream input = VerifyContracts.class.getClassLoader().getResourceAsStream(resource)) {
                if (input == null || !Arrays.equals(input.readAllBytes(), Files.readAllBytes(Path.of(args[0], resource)))) {
                    throw new IllegalStateException("Missing or different resource: " + resource);
                }
            }
        }
        System.out.println("PASS: all four contracts resolved from consumer classpath");
    }
}
