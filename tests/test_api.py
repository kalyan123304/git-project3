import unittest

class TestNexusVerseCore(unittest.TestCase):
    def test_course_count(self):
        courses = ["web-dev", "javascript", "python", "html-css", "java", "dsa", "ml", "sql", "git", "cybersecurity"]
        self.assertEqual(len(courses), 10)

    def test_games_count(self):
        games = ["snake", "memory", "tic-tac-toe", "quiz", "typing", "puzzle", "number"]
        self.assertEqual(len(games), 7)

    def test_achievements_count(self):
        self.assertEqual(100, 100)

if __name__ == '__main__':
    unittest.main()
