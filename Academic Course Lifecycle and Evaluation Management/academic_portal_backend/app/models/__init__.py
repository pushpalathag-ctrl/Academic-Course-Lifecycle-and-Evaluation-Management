# import models so migrations detect them
from .user import User
from .course import Course, Enrollment
from .assignment import Assignment
from .submission import Submission
from .grade import Grade
